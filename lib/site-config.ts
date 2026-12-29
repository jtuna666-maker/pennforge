/**
 * PENNFORGE — Central Site Configuration
 * --------------------------------------
 * Edit everything customer-facing here: brand, copy, pricing, features,
 * industries, FAQs, demo script, and contact/legal placeholders.
 * Components read from this file so copy changes don't require hunting
 * through JSX.
 */

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
export const brand = {
  name: "PennForge",
  tagline: "You do your job. We handle the phones.",
  // Logo is an inline SVG component (components/Logo.tsx) so it can be
  // swapped for the official logo later without touching layout.
} as const;

// ---------------------------------------------------------------------------
// Contact & legal placeholders — FILL THESE IN before launch
// ---------------------------------------------------------------------------
export const contact = {
  /** Public contact email shown in footer / final CTA. */
  email: "jesse@pennforge.app",
  /** Public phone number (Lucy demo line + business contact). */
  phone: "(570) 529-9998",
  /** tel: link for the public number. */
  phoneHref: "tel:+15705299998",
} as const;

export const legal = {
  privacyPolicyUrl: "/privacy-policy",
  termsOfServiceUrl: "/terms-of-service",
} as const;

export const seo = {
  /** Update this when a custom production domain is connected. */
  canonicalUrl: "https://www.pennforge.app/",
  siteName: "PennForge",
};

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Start Onboarding", href: "/onboarding" },
] as const;

export const ctaLabels = {
  requestDemo: "Request a Demo",
  requestFreeDemo: "Request a Free Demo",
  requestYourFreeDemo: "Request Your Free Demo",
  seeHowItWorks: "See How It Works",
  askQuestion: "Ask a Question",
} as const;

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------
export const hero = {
  eyebrow: "You do your job. We handle the phones.",
  headlineTop: "EVERY CALL ANSWERED.",
  headlineAccent: "EVERY MESSAGE TAKEN.",
  subcopy:
    "You’re busy getting the job done. PennForge handles the phone — Lucy answers your calls and takes the message, 24/7, so callers get an answer instead of voicemail.",
  benefits: [
    "Answer Calls 24/7",
    "Capture New Leads",
    "Take Messages",
    "Catch More Leads",
  ] as string[],
} as const;

// ---------------------------------------------------------------------------
// Problem (Section C) — pain points. No invented statistics.
// ---------------------------------------------------------------------------
export const painPoints = [
  {
    title: "You’re on the job and can’t answer",
    body: "Wrenches in hand, crawlspace, rooftop — the phone rings and there’s no good moment to pick up.",
  },
  {
    title: "Callers dial the next contractor",
    body: "When nobody answers, most people don’t leave a message. They call whoever picks up first.",
  },
  {
    title: "After-hours inquiries go unanswered",
    body: "Emergencies don’t respect business hours. Neither do the customers deciding who to hire.",
  },
  {
    title: "Leads get buried in voicemail",
    body: "Messages pile up, details get lost, and follow-ups happen days late — if they happen at all.",
  },
] as const;

// ---------------------------------------------------------------------------
// How it works (Section D)
// ---------------------------------------------------------------------------
export const howItWorksSteps = [
  {
    number: "01",
    title: "A Customer Calls",
    body: "An existing or prospective customer calls your business number — just like they always have.",
  },
  {
    number: "02",
    title: "PennForge Answers",
    body: "Your AI receptionist greets them professionally, using information about your business.",
  },
  {
    number: "03",
    title: "Details Are Captured",
    body: "PennForge gathers contact information, service needs, and the caller’s message.",
  },
  {
    number: "04",
    title: "You Get the Lead",
    body: "The message is emailed straight to you, so you can call back with the details in hand.",
  },
] as const;

export const howItWorksNote =
  "During setup, you tell us where to email your call summaries and which urgent calls, if any, should be passed to you.";

// ---------------------------------------------------------------------------
// Interactive demo preview (Section E)
// ---------------------------------------------------------------------------
export const demoCall = {
  callerName: "Sarah Mitchell",
  callerPhone: "(570) 555-0148", // fictional demo number
  businessName: "Summit Ridge Plumbing", // fictional demo company
  request: "Leaking water heater",
  location: "Mansfield, PA",
  /** Scripted transcript. The component plays these in order. */
  script: [
    { speaker: "ai" as const, text: "Thank you for calling Summit Ridge Plumbing. How can I help you today?" },
    { speaker: "caller" as const, text: "Hi, my water heater is leaking and I need someone to take a look." },
    { speaker: "ai" as const, text: "I can help collect the details for the team. May I have your name and the best phone number to reach you?" },
    { speaker: "caller" as const, text: "Sarah Mitchell — 570-555-0148." },
    { speaker: "ai" as const, text: "Thanks, Sarah. Is the leak steady, or more of a slow drip?" },
    { speaker: "caller" as const, text: "Steady. There's water pooling around the base." },
    { speaker: "ai" as const, text: "Got it — I'll flag this as urgent. What's the address for the service visit?" },
    { speaker: "caller" as const, text: "214 Maple Street, Mansfield." },
    { speaker: "ai" as const, text: "Perfect. I've passed everything to the team — expect a call back shortly to confirm your appointment window. Anything else I can help with?" },
    { speaker: "caller" as const, text: "That's everything. Thank you!" },
  ],
  /** Lead summary shown after the call completes. */
  leadSummary: [
    { label: "Name", value: "Sarah Mitchell" },
    { label: "Phone", value: "(570) 555-0148" },
    { label: "Service needed", value: "Leaking water heater — steady leak, water pooling" },
    { label: "Address", value: "214 Maple Street, Mansfield, PA" },
    { label: "Priority", value: "Urgent" },
  ],
} as const;

// ---------------------------------------------------------------------------
// Features (Section F)
// ---------------------------------------------------------------------------
export const features = [
  {
    icon: "PhoneCall",
    title: "24/7 Call Answering",
    body: "Callers get an answer instead of voicemail — nights, weekends, holidays.",
  },
  {
    icon: "UserPlus",
    title: "Lead Capture",
    body: "Names, numbers, and service needs are collected on every call so no inquiry slips away.",
  },
  {
    icon: "MessageSquare",
    title: "Message Taking",
    body: "Every caller can leave a detailed message — name, number, and what they need — emailed straight to you so you can call back.",
  },
  {
    icon: "BookOpen",
    title: "Answers About Your Business",
    body: "Lucy knows your services, service area, and hours, so she can answer the questions callers ask most.",
  },
  {
    icon: "BellRing",
    title: "Call Summaries & Notifications",
    body: "Get a clear summary by email after each call so you know exactly who called and what they need.",
  },
  {
    icon: "PhoneForwarded",
    title: "Calls Passed to a Real Person",
    body: "Urgent or sensitive calls can be transferred to you or your team — a real person — when it matters.",
  },
  {
    icon: "MoonStar",
    title: "After-Hours Coverage",
    body: "Evening and weekend callers get the same professional greeting as midday ones.",
  },
] as const;

// ---------------------------------------------------------------------------
// Industries (Section G)
// ---------------------------------------------------------------------------
export const industries = [
  {
    icon: "Wrench",
    name: "Plumbing",
    useCase: "Capture emergency plumbing requests while you’re already on another job.",
  },
  {
    icon: "Thermometer",
    name: "HVAC",
    useCase: "Handle heating and cooling inquiries during your busiest seasons.",
  },
  {
    icon: "Zap",
    name: "Electrical",
    useCase: "Qualify service calls and outages without stopping mid-panel.",
  },
  {
    icon: "House",
    name: "Roofing",
    useCase: "Take storm-damage inquiries the moment they come in — even at 2am.",
  },
  {
    icon: "Leaf",
    name: "Landscaping",
    useCase: "Take estimate requests and cleanup calls while you’re out on the mower.",
  },
  {
    icon: "HardHat",
    name: "General Contracting",
    useCase: "Field project inquiries from the jobsite without missing a beat.",
  },
] as const;

// ---------------------------------------------------------------------------
// Pricing (Section H) — approved Dec 29, 2026: Monthly anchor + 6-Month + Yearly prepaid.
// ---------------------------------------------------------------------------
export const pricing = {
  planName: "PennForge Professional",
  monthlyPrice: 199,
  setupFee: 99,
  overageRate: 0.2,
  includedMinutes: 500,
  plans: [
    {
      name: "Monthly",
      price: "$199/month",
      lines: [
        "$99 one-time onboarding. Month-to-month, cancel with 30 days' notice.",
        "Best if you want to start small.",
      ],
      href: "https://buy.stripe.com/aFacN4559cD42cC1ONao805",
      cta: "Start Monthly",
      featured: false,
    },
    {
      name: "6-Month",
      price: "$1,074",
      priceNote: "works out to $179/month",
      lines: ["Onboarding waived. Save $219 vs monthly."],
      href: "https://buy.stripe.com/cNidR80OT32u6sSbpnao806",
      cta: "Start 6-Month",
      featured: false,
    },
    {
      name: "Yearly",
      price: "$1,990",
      priceNote: "works out to $165.83/month",
      badge: "⭐ Best value",
      lines: ["2 months free. Onboarding waived. Save $497 vs monthly."],
      href: "https://buy.stripe.com/28EcN40OTdH8g3sdxvao807",
      cta: "Start Yearly",
      featured: true,
    },
  ],
  includes: [
    "Lucy, your AI receptionist, answers your calls",
    "24/7 availability",
    "500 AI call minutes per month",
    "Lucy learns your services, area, and hours",
    "Takes the caller’s name, number, and what they need",
    "Urgent calls can be transferred to you or your team",
    "Call summaries by email after every call",
    "Custom greeting wording",
  ] as string[],
  note: "Questions about your setup? Call Lucy or email Jesse and we’ll walk you through it.",
} as const;

// ---------------------------------------------------------------------------
// Why PennForge (Section I)
// ---------------------------------------------------------------------------
export const whyPennForge = {
  headline: "You Handle the Work. We’ll Handle the Calls.",
  points: [
    {
      title: "Stay focused on the jobsite",
      body: "No more stopping mid-job to answer the phone. Finish the work in front of you.",
    },
    {
      title: "A professional first impression",
      body: "Every caller gets a prompt, courteous greeting — even when you’re under a sink.",
    },
    {
      title: "Coverage outside business hours",
      body: "Evenings, weekends, holidays: your business keeps answering.",
    },
    {
      title: "Fewer interruptions",
      body: "Routine questions get handled; only the calls that need you reach you.",
    },
    {
      title: "Lead info stays organized",
      body: "Names, needs, and messages captured the same way, every time.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// FAQ (Section J)
// ---------------------------------------------------------------------------
// Approved answers (finalized Oct 2026).
export const faqs = [
  {
    q: "Will PennForge work with my existing business phone number?",
    a: "Yes — through call forwarding. Customers keep calling the number they know; nothing to install.",
  },
  {
    q: "Can it answer calls after hours?",
    a: "Yes. PennForge answers around the clock — evenings, weekends, and holidays — so after-hours callers reach your business instead of voicemail.",
  },
  {
    q: "Can it schedule appointments?",
    a: "Not yet. Right now Lucy answers the call, takes the message — including any time the caller asks for — and emails it to you, so you call back and set the time yourself.",
  },
  {
    q: "What happens if a customer needs to speak with a real person?",
    a: "PennForge can transfer calls to you or a team member when a caller needs a real person — for example, urgent or sensitive situations you define during setup.",
  },
  {
    q: "Can I customize what the AI says?",
    a: "Yes. You choose the greeting wording and the answers to your common questions. The voice itself stays the same and does not sound like you; only the words she says are customized for your business.",
  },
  {
    q: "What happens if I exceed 500 minutes?",
    a: "Additional AI minutes are billed at $0.20 per minute. You’ll see your usage so there are no surprises.",
  },
  {
    q: "How long does setup take?",
    a: "Up and running in 2–3 business days once onboarding is complete.",
  },
  {
    q: "Is there a contract or cancellation policy?",
    a: "Monthly is month-to-month, cancel with 30 days' notice. Or prepay: 6 months for $1,074 or a year for $1,990, onboarding waived on both. Prepaid plans renew at the same price; cancel before renewal and service runs to the end of your term. Unused minutes don't roll over.",
  },
  {
    q: "Will customers know they’re speaking with AI?",
    a: "Lucy greets callers professionally. Where the law requires it, she tells them she’s an AI receptionist.",
  },
] as const;

// ---------------------------------------------------------------------------
// Final CTA (Section K)
// ---------------------------------------------------------------------------
export const finalCta = {
  headline: "Your Next Customer Is Calling.",
  subheadline: "Make sure your business is ready to answer.",
} as const;

// ---------------------------------------------------------------------------
// Demo request form (Section 6)
// ---------------------------------------------------------------------------
export const demoForm = {
  industries: [
    "Plumbing",
    "HVAC",
    "Electrical",
    "Roofing",
    "Landscaping",
    "General Contracting",
    "Other",
  ] as string[],
  /** API endpoint the form posts to. The route currently runs in
   *  development mode (no provider connected) — see app/api/demo-request/route.ts */
  endpoint: "/api/demo-request",
} as const;
