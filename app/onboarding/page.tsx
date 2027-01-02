// PennForge /onboarding page — app/onboarding/page.tsx
// Dark theme: site background is navy #0B1424, so page text is light.
// Form inputs stay white with dark text so typed text and placeholders read clearly.
// "How it works" box stays light (bg-slate-50) with dark text — it was the only readable block before this fix.
// Stripe step is on the SUCCESS screen: fill in the form, submit, then pay via the live Payment Link.
// Pricing buttons link here with ?plan=monthly|6-month|yearly to pre-select the plan (still changeable).
// The summary-email fields are mapped into the existing `messageDestination`
// payload key, and both acknowledgment checkboxes map into `termsAck`, so the
// /api/onboarding payload field names are unchanged.
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SubpageHeader } from "@/components/SubpageHeader";

const REFUND_SENTENCE =
  "The $99 onboarding fee is non-refundable once setup work has begun. If you cancel before setup work begins, we'll refund it in full.";

const PLAN_OPTIONS = [
  {
    key: "monthly",
    value: "Monthly — $199/month + $99 onboarding",
    label: "Monthly — $199/month (+ $99 one-time onboarding)",
    href: "https://buy.stripe.com/aFacN4559cD42cC1ONao805",
    payLabel: "Pay Monthly — $298 due today ($99 setup + $199 first month) with Stripe",
  },
  {
    key: "6-month",
    value: "6-Month — $1,074 prepaid, onboarding waived",
    label: "6-Month — $1,074 prepaid (works out to $179/month, onboarding waived)",
    href: "https://buy.stripe.com/cNidR80OT32u6sSbpnao806",
    payLabel: "Pay 6-Month — $1,074 with Stripe",
  },
  {
    key: "yearly",
    value: "Yearly — $1,990 prepaid, onboarding waived",
    label: "Yearly — $1,990 prepaid (2 months free, works out to $165.83/month, onboarding waived)",
    href: "https://buy.stripe.com/28EcN40OTdH8g3sdxvao807",
    payLabel: "Pay Yearly — $1,990 with Stripe",
  },
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Affitor partner attribution: the tracker sets affitor_click_id and
// affitor_aff_url cookies when a visitor arrives via a partner link
// (?aff=code or ?via=code; aff takes precedence). Legacy cookie names
// are read as fallbacks.
function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  if (!match) return "";
  try {
    return decodeURIComponent(match.slice(name.length + 1)).trim();
  } catch {
    return "";
  }
}

// Stripe client_reference_id only allows letters, numbers, dashes, underscores.
function stripePaymentHref(href: string, partnerCode: string): string {
  if (!/^[A-Za-z0-9_-]{1,200}$/.test(partnerCode)) return href;
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}client_reference_id=${encodeURIComponent(partnerCode)}`;
}

const DAY_FIELDS = [
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "fri", label: "Friday" },
  { key: "sat", label: "Saturday" },
  { key: "sun", label: "Sunday" },
] as const;

type DayKey = (typeof DAY_FIELDS)[number]["key"];
type DayHours = { closed: boolean; open: string; close: string };

const DEFAULT_APPOINTMENT_HOURS: Record<DayKey, DayHours> = {
  mon: { closed: false, open: "08:00", close: "17:00" },
  tue: { closed: false, open: "08:00", close: "17:00" },
  wed: { closed: false, open: "08:00", close: "17:00" },
  thu: { closed: false, open: "08:00", close: "17:00" },
  fri: { closed: false, open: "08:00", close: "17:00" },
  sat: { closed: true, open: "08:00", close: "12:00" },
  sun: { closed: true, open: "08:00", close: "12:00" },
};

function OnboardingForm() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const preselectedPlan: string =
    PLAN_OPTIONS.find((option) => option.key === planParam)?.value ?? "";
  const [values, setValues] = useState({
    plan: preselectedPlan,
    businessName: "",
    businessType: "",
    serviceArea: "",
    services: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    currentNumber: "",
    numberChoice: "",
    hours: "",
    holidaysOpen: "closed",
    afterHours: "",
    greeting: "",
    commonQuestions: "",
    scheduling: "",
    transferRules: "",
    summaryEmail: "",
    summaryEmailAlt: "",
    heardAbout: "",
    referredBy: "",
    notes: "",
    company_website: "", // honeypot — must stay empty
  });
  const [planAck, setPlanAck] = useState(false);
  const [appointmentHours, setAppointmentHours] =
    useState<Record<DayKey, DayHours>>(DEFAULT_APPOINTMENT_HOURS);
  const [termsAck, setTermsAck] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [partnerCode, setPartnerCode] = useState("");
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400";
  const labelClass = "block text-sm font-semibold text-slate-200 mb-1";
  const stepClass = "text-xs font-semibold uppercase tracking-wide text-orange-400";
  const fieldErrorClass = "mt-1 text-sm text-red-300";

  const clearFieldError = (key: string) =>
    setFieldErrors((errs) => {
      if (!errs[key]) return errs;
      const next = { ...errs };
      delete next[key];
      return next;
    });

  const set =
    (key: keyof typeof values) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      clearFieldError(key);
      setValues((v) => ({ ...v, [key]: e.target.value }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const errors: Record<string, string> = {};
    if (!values.summaryEmail.trim()) {
      errors.summaryEmail = "Enter the email where call summaries should go.";
    } else if (!EMAIL_RE.test(values.summaryEmail.trim())) {
      errors.summaryEmail = "That summary email doesn't look complete — check the spelling.";
    }
    if (values.summaryEmailAlt.trim() && !EMAIL_RE.test(values.summaryEmailAlt.trim())) {
      errors.summaryEmailAlt = "That second summary email doesn't look complete — check the spelling, or leave it blank.";
    }
    if (!planAck) {
      errors.planAck = "Please tick this box to confirm the plan, price, and refund terms.";
    }
    if (!termsAck) {
      errors.termsAck = "Please tick this box to confirm you've read the Terms and Privacy Policy.";
    }
    setFieldErrors(errors);
    const firstErrorId = ["summaryEmail", "summaryEmailAlt", "planAck", "termsAck"].find(
      (id) => errors[id]
    );
    if (firstErrorId) {
      document.getElementById(firstErrorId)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      // Map the email-typed summary fields into the existing payload key.
      const { summaryEmail, summaryEmailAlt, ...rest } = values;
      const messageDestination = [summaryEmail.trim(), summaryEmailAlt.trim()]
        .filter(Boolean)
        .join(", ");
      const affitorClick =
        readCookie("affitor_click_id") || readCookie("affitor_click");
      let affitorCode =
        readCookie("customer_code") ||
        readCookie("affitor_code") ||
        (searchParams.get("aff") ?? "").trim() ||
        (searchParams.get("via") ?? "").trim();
      if (!affitorCode) {
        try {
          const landing = new URL(readCookie("affitor_aff_url"));
          affitorCode = (
            landing.searchParams.get("aff") ??
            landing.searchParams.get("via") ??
            ""
          ).trim();
        } catch {
          // No usable landing-URL cookie; partner code stays empty.
        }
      }
      setPartnerCode(affitorCode);
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...rest,
          messageDestination,
          appointmentHours: Object.fromEntries(
            DAY_FIELDS.map(({ key }) => [
              key,
              appointmentHours[key].closed
                ? null
                : [appointmentHours[key].open, appointmentHours[key].close],
            ])
          ),
          holidaysOpen: values.holidaysOpen === "open",
          termsAck: true,
          affitorClick,
          affitorCode,
        }),
      });
      const data = (await res.json()) as { ok: boolean; errors?: string[] };
      if (!res.ok || !data.ok) {
        throw new Error(data.errors?.join(" ") ?? "Submission failed.");
      }
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <SubpageHeader />
        <h1 className="text-3xl font-bold text-white">
          Details received — one step left
        </h1>
        <p className="mt-3 text-slate-300">
          Thanks — your onboarding details are with Jesse. <strong className="text-slate-100">Next step:</strong>{" "}
          complete payment now for the plan you picked
          {values.plan ? <>: <strong className="text-slate-100">{values.plan}</strong></> : null}.
          We don&apos;t start setup until payment is complete, and we never
          see your card number.
        </p>
        <div className="mt-6 flex flex-col items-start gap-3">
          {PLAN_OPTIONS.map((option) => (
            <a
              key={option.value}
              href={stripePaymentHref(option.href, partnerCode)}
              target="_blank"
              rel="noopener noreferrer"
              className={
                values.plan === option.value
                  ? "inline-block rounded-md bg-orange-500 px-6 py-3 font-semibold text-slate-900"
                  : "inline-block rounded-md border border-slate-500 px-6 py-3 font-semibold text-slate-200"
              }
            >
              {option.payLabel}
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-300">
          <strong className="text-slate-100">Paying with Goldbacks instead of card?</strong>{" "}
          Don&apos;t pay through Stripe — email{" "}
          <a href="mailto:jesse@pennforge.app" className="underline">
            jesse@pennforge.app
          </a>{" "}
          and we&apos;ll arrange mail or in-person payment. PennForge is a
          Goldback featured business; onboarding begins once your payment is
          received and processed.
        </p>
        <p className="mt-4 text-sm text-slate-400">
          Every plan includes 1,000 AI minutes a month; extra minutes are
          $0.20 each, billed monthly. Prepaid plans are non-refundable once
          setup is complete and calls have started, and renew at the same
          price — cancel before renewal and service runs to the end of your
          term. {REFUND_SENTENCE} Setup is in 2–3 business days once
          onboarding and payment are complete. Questions? Call Lucy at{" "}
          <a href="tel:+15705299998" className="underline">
            (570) 529-9998
          </a>{" "}
          or email{" "}
          <a href="mailto:jesse@pennforge.app" className="underline">
            jesse@pennforge.app
          </a>
          .
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <SubpageHeader />
      <h1 className="text-3xl font-bold text-white">Start Onboarding</h1>
      <p className="mt-3 text-slate-300">
        Tell us about your business and how you want calls handled, and
        we&apos;ll get you set up in 2–3 business days once onboarding and
        payment are complete.
      </p>
      <p className="mt-2 text-sm text-slate-400">
        Takes about 5 minutes. Fields marked * are required. You can change
        anything later — just email Jesse.
      </p>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">How it works</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Fill in this questionnaire.</li>
          <li>
            After you submit, you&apos;ll pay for your chosen plan securely
            through Stripe. We don&apos;t start setup until payment is
            complete, and we never see your card number.
          </li>
          <li>
            We confirm your details, configure your greeting, business
            knowledge, and how your calls and messages should be handled, and test it with you.
          </li>
          <li>
            You keep your existing number and forward it to your PennForge
            number, or use the new PennForge number directly.
          </li>
        </ol>
        <p className="mt-3">
          <strong>Price:</strong> Monthly $199/month + $99 one-time
          onboarding, month-to-month, cancel with 30 days&apos; notice — or
          prepay and save: 6 months $1,074, 1 year $1,990 (2 months free),
          onboarding waived on prepaid. Every plan: 1,000 AI minutes included,
          $0.20/minute overage billed monthly. Prepaid plans renew at the
          same price; cancel before renewal and service runs to the end of
          your term. Prepaid fees are non-refundable once setup is complete
          and calls have started. {REFUND_SENTENCE} Unused minutes do not
          roll over.
        </p>
        <p className="mt-2">
          <strong>What Lucy does:</strong> Answers 24/7, greets callers,
          answers common questions about your business, takes name, number,
          and need, transfers the urgent calls you define during setup, and
          emails you a summary after every call. She does not book
          appointments or dispatch work. Where the law
          requires it, she tells callers she is an AI receptionist. PennForge does not record or
          store call audio. PennForge is not an emergency service — callers
          with emergencies are directed to 911.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        <section>
          <p className={stepClass}>Step 1 of 3 — Your plan &amp; business</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-100">Your plan</h2>
          <div className="mt-3">
            <label className={labelClass} htmlFor="plan">Choose your plan *</label>
            <select className={inputClass} id="plan" name="plan" required value={values.plan} onChange={set("plan")}>
              <option value="">Choose one…</option>
              {PLAN_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-400">
              Same service on every plan — Lucy answers 24/7, takes the
              message, transfers the urgent calls you define during setup, and
              emails you a summary after every call. You pay on the next
              screen after submitting.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Due today after you submit: Monthly $298 ($199 + $99 onboarding)
              · 6-Month $1,074 · Yearly $1,990. Onboarding waived on prepaid.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Paying with Goldbacks instead of card? Submit this form, then
              email jesse@pennforge.app and we&apos;ll arrange mail or
              in-person payment. Setup begins after payment is received and
              processed.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-100">Your business</h2>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="businessName">Business name *</label>
              <input className={inputClass} id="businessName" name="businessName" autoComplete="organization" required value={values.businessName} onChange={set("businessName")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="businessType">Type of business *</label>
              <select className={inputClass} id="businessType" name="businessType" autoComplete="off" required value={values.businessType} onChange={set("businessType")}>
                <option value="">Choose one…</option>
                <option>Plumbing</option>
                <option>HVAC</option>
                <option>Electrical</option>
                <option>Roofing</option>
                <option>Landscaping</option>
                <option>General contracting</option>
                <option>Other home service</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="serviceArea">Towns / service area</label>
              <input className={inputClass} id="serviceArea" name="serviceArea" autoComplete="off" placeholder="e.g. Troy, Canton, Wellsboro" value={values.serviceArea} onChange={set("serviceArea")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="services">Services you offer *</label>
              <textarea className={inputClass} id="services" name="services" autoComplete="off" rows={3} required placeholder="List the main services callers ask about" value={values.services} onChange={set("services")} />
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-100">Your contact</h2>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="contactName">Your name *</label>
              <input className={inputClass} id="contactName" name="contactName" autoComplete="name" required value={values.contactName} onChange={set("contactName")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="contactPhone">Phone *</label>
              <input className={inputClass} id="contactPhone" name="contactPhone" type="tel" autoComplete="tel" inputMode="tel" required value={values.contactPhone} onChange={set("contactPhone")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="contactEmail">Email *</label>
              <input className={inputClass} id="contactEmail" name="contactEmail" type="email" autoComplete="email" inputMode="email" required value={values.contactEmail} onChange={set("contactEmail")} />
            </div>
          </div>
        </section>

        <section>
          <p className={stepClass}>Step 2 of 3 — Phone &amp; hours</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-100">Your phone number</h2>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="currentNumber">Current business number *</label>
              <input className={inputClass} id="currentNumber" name="currentNumber" type="tel" autoComplete="tel" inputMode="tel" required value={values.currentNumber} onChange={set("currentNumber")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="numberChoice">How do you want to use it? *</label>
              <select className={inputClass} id="numberChoice" name="numberChoice" autoComplete="off" required value={values.numberChoice} onChange={set("numberChoice")}>
                <option value="">Choose one…</option>
                <option>Keep my number and forward it to PennForge</option>
                <option>Use a new PennForge number instead</option>
                <option>Not sure yet — talk it through with me</option>
              </select>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-100">Hours &amp; call handling</h2>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="hours">Business hours *</label>
              <textarea className={inputClass} id="hours" name="hours" autoComplete="off" rows={2} required placeholder="e.g. Mon–Fri 8–4, Sat 8–12" value={values.hours} onChange={set("hours")} />
            </div>
            <fieldset>
              <legend className={labelClass}>
                Appointment hours for each day *
              </legend>
              <p className="mb-2 text-xs text-slate-400">
                If appointment booking is turned on for your shop, Lucy
                only offers times inside these hours. Tick Closed for
                days you take no appointments.
              </p>
              <div className="space-y-2">
                {DAY_FIELDS.map(({ key, label }) => (
                  <div key={key} className="flex flex-wrap items-center gap-2">
                    <span className="w-24 text-sm text-slate-200">{label}</span>
                    <label className="flex items-center gap-1 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={appointmentHours[key].closed}
                        onChange={(e) =>
                          setAppointmentHours((h) => ({
                            ...h,
                            [key]: { ...h[key], closed: e.target.checked },
                          }))
                        }
                      />
                      Closed
                    </label>
                    <input
                      type="time"
                      aria-label={`${label} opening time`}
                      className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900 disabled:opacity-50"
                      disabled={appointmentHours[key].closed}
                      required={!appointmentHours[key].closed}
                      value={appointmentHours[key].open}
                      onChange={(e) =>
                        setAppointmentHours((h) => ({
                          ...h,
                          [key]: { ...h[key], open: e.target.value },
                        }))
                      }
                    />
                    <span className="text-slate-400">to</span>
                    <input
                      type="time"
                      aria-label={`${label} closing time`}
                      className="rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900 disabled:opacity-50"
                      disabled={appointmentHours[key].closed}
                      required={!appointmentHours[key].closed}
                      value={appointmentHours[key].close}
                      onChange={(e) =>
                        setAppointmentHours((h) => ({
                          ...h,
                          [key]: { ...h[key], close: e.target.value },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </fieldset>
            <div>
              <label className={labelClass} htmlFor="holidaysOpen">
                Appointments on federal holidays? *
              </label>
              <select className={inputClass} id="holidaysOpen" name="holidaysOpen" required value={values.holidaysOpen} onChange={set("holidaysOpen")}>
                <option value="closed">Closed on federal holidays — no appointments</option>
                <option value="open">Open on federal holidays — normal hours for that day</option>
              </select>
              <p className="mt-1 text-xs text-slate-400">
                Your choice, per shop. Closed is the safer default for
                most shops.
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="afterHours">What should happen after hours?</label>
              <textarea className={inputClass} id="afterHours" name="afterHours" autoComplete="off" rows={2} placeholder="e.g. Take a message for everything, or transfer urgent calls" value={values.afterHours} onChange={set("afterHours")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="greeting">Greeting wording you want</label>
              <textarea className={inputClass} id="greeting" name="greeting" autoComplete="off" rows={2} placeholder="e.g. Thanks for calling [Business Name], how can I help?" value={values.greeting} onChange={set("greeting")} />
              <p className="mt-1 text-xs text-slate-400">
                This is wording only — the voice stays the same, it does not sound like you.
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="commonQuestions">Common questions callers ask, and your answers</label>
              <textarea className={inputClass} id="commonQuestions" name="commonQuestions" autoComplete="off" rows={4} placeholder="e.g. Do you do emergency calls? Yes, 24-hour emergency… / What areas do you cover?…" value={values.commonQuestions} onChange={set("commonQuestions")} />
            </div>
          </div>
        </section>

        <section>
          <p className={stepClass}>Step 3 of 3 — Call handling</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-100">How you handle appointments, transfers &amp; messages</h2>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="scheduling">How does scheduling work for you?</label>
              <p className="mb-1 text-xs text-slate-400">
                Tell us how scheduling works today. Appointment hours
                and your holiday choice above are what Lucy follows if
                booking is turned on for your shop.
              </p>
              <textarea className={inputClass} id="scheduling" name="scheduling" autoComplete="off" rows={2} placeholder="e.g. Lucy takes the request and preferred times; we call back to confirm. We use Google Calendar." value={values.scheduling} onChange={set("scheduling")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="transferRules">When should Lucy pass a call to a real person?</label>
              <textarea className={inputClass} id="transferRules" name="transferRules" autoComplete="off" rows={2} placeholder="e.g. Transfer urgent leaks / no-heat calls to [name/number], take a message for everything else" value={values.transferRules} onChange={set("transferRules")} />
            </div>
            <div>
              <label className={labelClass} htmlFor="summaryEmail">Summary email *</label>
              <input
                className={inputClass}
                id="summaryEmail"
                name="summaryEmail"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@yourbusiness.com"
                aria-describedby={fieldErrors.summaryEmail ? "summaryEmail-help summaryEmail-error" : "summaryEmail-help"}
                aria-invalid={fieldErrors.summaryEmail ? true : undefined}
                value={values.summaryEmail}
                onChange={set("summaryEmail")}
              />
              <p id="summaryEmail-help" className="mt-1 text-xs text-slate-400">
                Lucy emails every call summary here. Double-check spelling —
                this is where your leads land.
              </p>
              {fieldErrors.summaryEmail ? (
                <p id="summaryEmail-error" role="alert" className={fieldErrorClass}>
                  {fieldErrors.summaryEmail}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="summaryEmailAlt">Also send summaries to</label>
              <input
                className={inputClass}
                id="summaryEmailAlt"
                name="summaryEmailAlt"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="Optional second email"
                aria-describedby={fieldErrors.summaryEmailAlt ? "summaryEmailAlt-error" : undefined}
                aria-invalid={fieldErrors.summaryEmailAlt ? true : undefined}
                value={values.summaryEmailAlt}
                onChange={set("summaryEmailAlt")}
              />
              {fieldErrors.summaryEmailAlt ? (
                <p id="summaryEmailAlt-error" role="alert" className={fieldErrorClass}>
                  {fieldErrors.summaryEmailAlt}
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-100">How did you find us?</h2>
          <p className="mt-1 text-sm text-slate-400">Optional — it helps us know what&apos;s working.</p>
          <div className="mt-3 space-y-4">
            <div>
              <label className={labelClass} htmlFor="heardAbout">How did you hear about PennForge?</label>
              <select className={inputClass} id="heardAbout" name="heardAbout" autoComplete="off" value={values.heardAbout} onChange={set("heardAbout")}>
                <option value="">Choose one…</option>
                <option>Google search</option>
                <option>Facebook</option>
                <option>Referred by someone</option>
                <option>Word of mouth</option>
                <option>Other</option>
              </select>
            </div>
            {values.heardAbout === "Referred by someone" ? (
              <div>
                <label className={labelClass} htmlFor="referredBy">Who referred you?</label>
                <input className={inputClass} id="referredBy" name="referredBy" autoComplete="off" placeholder="Name of the person or business who sent you" value={values.referredBy} onChange={set("referredBy")} />
              </div>
            ) : null}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-100">Anything else?</h2>
          <div className="mt-3">
            <label className={labelClass} htmlFor="notes">Notes for Jesse</label>
            <textarea className={inputClass} id="notes" name="notes" autoComplete="off" rows={3} value={values.notes} onChange={set("notes")} />
          </div>
          <label className="mt-4 flex items-start gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              id="planAck"
              name="planAck"
              className="mt-1"
              aria-describedby={fieldErrors.planAck ? "planAck-error" : undefined}
              aria-invalid={fieldErrors.planAck ? true : undefined}
              checked={planAck}
              onChange={(e) => {
                clearFieldError("planAck");
                setPlanAck(e.target.checked);
              }}
            />
            <span>
              I understand the plan I picked above (Monthly $199/month + $99
              onboarding, or prepaid 6-Month $1,074 / Yearly $1,990 with
              onboarding waived), 1,000 minutes included, extra minutes
              $0.20 each billed monthly, and prepaid renews at the same price
              and is non-refundable once setup is complete and calls have
              started. {REFUND_SENTENCE}
            </span>
          </label>
          {fieldErrors.planAck ? (
            <p id="planAck-error" role="alert" className={fieldErrorClass}>
              {fieldErrors.planAck}
            </p>
          ) : null}
          <label className="mt-4 flex items-start gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              id="termsAck"
              name="termsAck"
              className="mt-1"
              aria-describedby={fieldErrors.termsAck ? "termsAck-error" : undefined}
              aria-invalid={fieldErrors.termsAck ? true : undefined}
              checked={termsAck}
              onChange={(e) => {
                clearFieldError("termsAck");
                setTermsAck(e.target.checked);
              }}
            />
            <span>
              I have read the{" "}
              <a href="/terms-of-service" className="underline">Terms of Service</a>{" "}
              and{" "}
              <a href="/privacy-policy" className="underline">Privacy Policy</a>.
              I understand Lucy is an AI receptionist, PennForge does not
              record call audio, and PennForge is not an emergency service —
              emergencies go to 911.
            </span>
          </label>
          {fieldErrors.termsAck ? (
            <p id="termsAck-error" role="alert" className={fieldErrorClass}>
              {fieldErrors.termsAck}
            </p>
          ) : null}
          {/* Honeypot — hidden from humans, bots fill it */}
          <input
            type="text"
            name="company_website"
            value={values.company_website}
            onChange={set("company_website")}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />
        </section>

        {error ? (
          <p role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-md bg-orange-500 px-6 py-3 font-semibold text-slate-900 disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Submit onboarding details"}
        </button>
        <p className="text-sm text-slate-400">
          Questions first? Call Lucy live at{" "}
          <a href="tel:+15705299998" className="underline">(570) 529-9998</a>{" "}
          or email{" "}
          <a href="mailto:jesse@pennforge.app" className="underline">jesse@pennforge.app</a>.
        </p>
      </form>
    </main>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl px-4 py-12">
          <SubpageHeader />
          <h1 className="text-3xl font-bold text-white">Start Onboarding</h1>
          <p className="mt-3 text-slate-300">Loading the onboarding form…</p>
        </main>
      }
    >
      <OnboardingForm />
    </Suspense>
  );
}
