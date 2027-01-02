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
  eyebrow: "AI PHONE RECEPTIONIST FOR CONTRACTORS & HOME SERVICES",
  headlineTop: "Every call answered.",
  headlineAccent: "Every message taken.",
  subcopy:
    "You’re on the tools, under a sink, or up a ladder. Lucy answers your business calls 24/7, takes the caller’s name, number, and what they need, passes urgent calls to a real person, and emails you a summary after every call. You do your job. We handle the phones.",
  benefits: [
    "Answers 24/7",
    "Email summary after every call",
    "Keep your number",
    "Setup in 2–3 business days",
    "From $199/month",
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
    { speaker: "ai" as const, text: "Perfect. I've passed everything to the team — they’ll call you back to set the time. Anything else I can help with?" },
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
    title: "Answered 24/7",
    body: "Nights, weekends, holidays: callers reach your business, not voicemail.",
  },
  {
    icon: "UserPlus",
    title: "Name, number, and need — captured",
    body: "Every caller leaves who they are, how to reach them, and what they need.",
  },
  {
    icon: "BellRing",
    title: "Summary in your inbox",
    body: "A clear email after every call, so you call back with the details in hand.",
  },
  {
    icon: "BookOpen",
    title: "Answers about your business",
    body: "Lucy knows your services, service area, and hours.",
  },
  {
    icon: "PhoneForwarded",
    title: "Urgent calls passed to a person",
    body: "You define during setup which calls transfer straight to you or your team.",
  },
  {
    icon: "Megaphone",
    title: "Your number, your greeting",
    body: "Keep the number customers know; choose the words Lucy greets them with.",
  },
] as const;

// ---------------------------------------------------------------------------
// Industries (Section G)
// ---------------------------------------------------------------------------
export const industries = [
  {
    icon: "Wrench",
    name: "Plumbing",
    useCase: "Emergency requests captured while you’re already on another job.",
  },
  {
    icon: "Thermometer",
    name: "HVAC",
    useCase: "Heating and cooling inquiries handled through your busiest seasons.",
  },
  {
    icon: "Zap",
    name: "Electrical",
    useCase: "Service calls and outages qualified without stopping mid-panel.",
  },
  {
    icon: "House",
    name: "Roofing",
    useCase: "Storm-damage inquiries taken the moment they come in — even at 2 a.m.",
  },
  {
    icon: "Leaf",
    name: "Landscaping",
    useCase: "Estimate and cleanup requests taken while you’re on the mower.",
  },
  {
    icon: "HardHat",
    name: "General Contracting",
    useCase: "Project inquiries fielded from the job site without missing a beat.",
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
  includedMinutes: 1000,
  plans: [
    {
      name: "Monthly",
      price: "$199/month",
      lines: [
        "$99 one-time onboarding.",
        "Start month-to-month. Cancel with 30 days' notice.",
      ],
      href: "/onboarding?plan=monthly",
      cta: "Start Monthly",
      featured: false,
    },
    {
      name: "6-Month",
      price: "$1,074",
      priceNote: "works out to $179/month",
      lines: [
        "Onboarding waived. Save $219 vs monthly.",
        "For shops ready to commit through the season.",
      ],
      href: "/onboarding?plan=6-month",
      cta: "Start 6-Month",
      featured: false,
    },
    {
      name: "Yearly",
      price: "$1,990",
      priceNote: "works out to $165.83/month",
      badge: "Best value",
      lines: [
        "Best value — two months free.",
        "Onboarding waived. Save $497 vs monthly.",
      ],
      href: "/onboarding?plan=yearly",
      cta: "Start Yearly",
      featured: true,
    },
  ],
  includes: [
    "Lucy, your AI receptionist, answers your calls",
    "24/7 availability",
    "1,000 AI call minutes per month",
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
  headline: "You handle the work. We’ll handle the calls.",
  points: [
    {
      title: "Stay focused on the job site",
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
  roi: {
    title: "One saved job can cover months of Lucy.",
    body: "If a missed call would have been a $600 job, catching one call a month pays for PennForge several times over. Lucy can’t promise you jobs — she makes sure the phone gets answered so you get the chance to win them.",
  },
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
    q: "What happens if I exceed 1,000 minutes?",
    a: "Additional AI minutes are billed at $0.20 per minute, monthly, on every plan. Your invoice shows the overage minutes, and you can email Jesse any time to ask where you stand. Unused minutes don’t roll over.",
  },
  {
    q: "How long does setup take?",
    a: "Up and running in 2–3 business days once onboarding is complete.",
  },
  {
    q: "Is there a contract or cancellation policy?",
    a: "Monthly is month-to-month, cancel with 30 days' notice. Or prepay: 6 months for $1,074 or a year for $1,990, onboarding waived on both. Prepaid plans renew at the same price; cancel before renewal and service runs to the end of your term. Unused minutes don't roll over. Prepaid fees are non-refundable once setup is complete and calls have started.",
  },
  {
    q: "Will customers know they’re speaking with AI?",
    a: "Lucy greets callers professionally. Where the law requires it, she tells them she’s an AI receptionist.",
  },
  {
    q: "What counts as an AI minute?",
    a: "Time Lucy spends on a call with your caller, totaled monthly; 1,000 minutes are included on every plan.",
  },
  {
    q: "What about emergencies?",
    a: "PennForge is not an emergency service. Callers with an emergency are directed to 911. For urgent work calls, you define during setup which calls Lucy transfers straight to you.",
  },
  {
    q: "Can I pay with Goldbacks?",
    a: "Yes. PennForge is a Goldback featured business and accepts Goldbacks by mail or in person for any plan. Setup begins once payment is received and processed. Card payment through Stripe is also available.",
  },
  {
    q: "What if Lucy gets a detail wrong?",
    a: "Lucy is AI and can occasionally mishear a name or number. Every summary includes the caller’s callback number — check it before you act, and tell Jesse about any mistake so he can tune your setup.",
  },
  {
    q: "Do I have to change my phone number?",
    a: "No. Keep your number and forward it to PennForge, or use a new PennForge number directly. Nothing to install, and no app for your customers.",
  },
] as const;

// ---------------------------------------------------------------------------
// Final CTA (Section K)
// ---------------------------------------------------------------------------
export const finalCta = {
  headline: "Your next customer is calling.",
  subheadline:
    "Make sure somebody answers. Call Lucy live, or start onboarding and be set up in 2–3 business days.",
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
