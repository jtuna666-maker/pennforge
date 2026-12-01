import { NextRequest, NextResponse } from "next/server";

/** Sends validated demo requests through Resend. Keep credentials server-side
 * and never log submitted names, email addresses, phone numbers, or messages.
 *
 * Bot defenses, cheapest first:
 * 1. Per-IP rate limit (in-memory; best-effort on serverless, still stops floods)
 * 2. Honeypot field (bots fill it; silently accepted and discarded)
 * 3. Disposable/test email domains + SQL-injection patterns rejected
 * 4. Cloudflare Turnstile token verified with Cloudflare (skipped only while
 *    TURNSTILE_SECRET_KEY is unset — the other layers still apply)
 */

type DemoRequestBody = {
  fullName?: unknown;
  businessName?: unknown;
  email?: unknown;
  phone?: unknown;
  industry?: unknown;
  callVolume?: unknown;
  message?: unknown;
  company_website?: unknown; // honeypot
  turnstileToken?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

// --- Rate limiting: 5 submissions per IP per hour ---
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateLimitHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX) {
    rateLimitHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateLimitHits.set(ip, hits);
  if (rateLimitHits.size > 5000) rateLimitHits.clear();
  return false;
}

function clientIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

// --- Disposable / test email domains (the Dec 1 probe used test.io) ---
const BLOCKED_EMAIL_DOMAINS = new Set([
  "test.io",
  "example.com",
  "example.org",
  "example.net",
  "example.edu",
  "mailinator.com",
  "yopmail.com",
  "guerrillamail.com",
  "temp-mail.org",
  "10minutemail.com",
  "sharklasers.com",
  "trashmail.com",
  "getnada.com",
  "tempmail.com",
  "maildrop.cc",
]);

// --- SQL-injection shapes seen in the Dec 1 probe ---
const SQL_PATTERNS = [
  /union\s+select/i,
  /sleep\s*\(/i,
  /benchmark\s*\(/i,
  /or\s+['"]?1['"]?\s*=\s*['"]?1/i,
  /--/,
  /\/\*/,
  /drop\s+table/i,
  /insert\s+into/i,
  /<script/i,
  /xp_cmdshell/i,
];

function blockedReason(body: DemoRequestBody): string | null {
  const domain = str(body.email).split("@").pop()?.toLowerCase() ?? "";
  if (domain && BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return "Please use a business email address.";
  }
  // Note: the email field itself is excluded here — a "--" or similar inside a
  // real address is legal, and the domain blocklist covers the email side.
  const scanned = (["fullName", "businessName", "phone", "industry", "callVolume", "message"] as const)
    .map((f) => str(body[f]))
    .join(" ");
  if (SQL_PATTERNS.some((re) => re.test(scanned))) {
    return "Invalid characters in submission.";
  }
  return null;
}

async function verifyTurnstile(token: string, remoteIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured yet — other layers still apply
  if (!token) return false;
  try {
    const params = new URLSearchParams({ secret, response: token });
    if (remoteIp && remoteIp !== "unknown") params.set("remoteip", remoteIp);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: params,
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    const data: unknown = await res.json();
    return !!data && typeof data === "object" && (data as { success?: unknown }).success === true;
  } catch {
    // Cloudflare unreachable — don't block a real visitor for that.
    return true;
  }
}

function validate(body: DemoRequestBody): string[] {
  const errors: string[] = [];

  if (!str(body.fullName)) errors.push("Full name is required.");
  if (!str(body.businessName)) errors.push("Business name is required.");
  if (!EMAIL_RE.test(str(body.email))) errors.push("A valid email is required.");
  if (str(body.phone).replace(/\D/g, "").length < 7)
    errors.push("A valid phone number is required.");
  if (!str(body.industry)) errors.push("Industry is required.");
  if (str(body.message).length > 2000) errors.push("Message is too long.");
  for (const field of ["fullName", "businessName", "phone", "industry", "callVolume"] as const) {
    if (str(body[field]).length > 200) errors.push(`${field} is too long.`);
  }
  if (str(body.email).length > 254) errors.push("Email is too long.");
  return errors;
}

export async function POST(req: NextRequest) {
  let body: DemoRequestBody;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid payload");
    }
    body = parsed as DemoRequestBody;
  } catch {
    return NextResponse.json({ ok: false, errors: ["Invalid request body."] }, { status: 400 });
  }

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, errors: ["Too many requests. Please try again later."] },
      { status: 429 },
    );
  }

  // Honeypot: bots fill this hidden field — silently accept and discard.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true, mode: "production" });
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const blocked = blockedReason(body);
  if (blocked) {
    return NextResponse.json({ ok: false, errors: [blocked] }, { status: 400 });
  }

  const turnstileOk = await verifyTurnstile(str(body.turnstileToken), ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, errors: ["Security check failed. Please try again."] },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.DEMO_REQUEST_TO_EMAIL;
  if (!apiKey || !from || !to || !EMAIL_RE.test(to)) {
    return NextResponse.json(
      { ok: false, errors: ["Demo requests are temporarily unavailable. Please try again later."] },
      { status: 503 },
    );
  }

  const text = [
    "New PennForge demo request",
    "",
    `Full name: ${str(body.fullName)}`,
    `Business: ${str(body.businessName)}`,
    `Email: ${str(body.email)}`,
    `Phone: ${str(body.phone)}`,
    `Industry: ${str(body.industry)}`,
    `Monthly call volume: ${str(body.callVolume) || "Not provided"}`,
    "",
    "Message:",
    str(body.message) || "Not provided",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: str(body.email),
        subject: "New PennForge demo request",
        text,
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    const result: unknown = await response.json();
    if (!response.ok || !result || typeof result !== "object" ||
        !("id" in result) || typeof result.id !== "string" || !result.id) {
      throw new Error("Email delivery failed");
    }
    return NextResponse.json({ ok: true, mode: "production" });
  } catch {
    return NextResponse.json(
      { ok: false, errors: ["Your request could not be sent. Please try again."] },
      { status: 502 },
    );
  }
}
