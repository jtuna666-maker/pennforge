"use client";

import { Check } from "lucide-react";
import { ctaLabels, pricing } from "@/lib/site-config";
import { useDemoModal } from "./demo-modal-context";
import { Reveal } from "./Reveal";

/**
 * Section H — Pricing. Approved Dec 29, 2026: Monthly anchor plus
 * 6-Month and Yearly prepaid options. Buttons go to onboarding with
 * the plan pre-picked (audit Fix 1); Stripe payment happens after
 * the setup form is submitted.
 */
export function Pricing() {
  const { openDemo } = useDemoModal();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-blueprint relative scroll-mt-20 overflow-hidden bg-navy-900/40 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex justify-center"
      >
        <div className="h-[420px] w-[720px] rounded-full bg-forge-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-forge-400 uppercase">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-5xl"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            Simple pricing. No surprises.
          </h2>
          <p className="mt-4 text-lg text-mist">
            You do your job. We handle the phones.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {pricing.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={0.1 * i}>
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-navy-950/90 shadow-2xl backdrop-blur ${
                  plan.featured
                    ? "border-forge-500/60 shadow-forge-500/20"
                    : "border-forge-500/30 shadow-forge-500/10"
                }`}
              >
                <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-forge-600 via-forge-400 to-forge-600" />
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-center text-sm font-semibold tracking-[0.2em] text-forge-400 uppercase">
                    {plan.name}
                  </h3>
                  {"badge" in plan && plan.badge ? (
                    <p className="mt-2 text-center">
                      <span className="inline-block rounded-full border border-forge-500/40 bg-forge-500/10 px-3 py-1 text-sm font-semibold text-forge-400">
                        {plan.badge}
                      </span>
                    </p>
                  ) : null}
                  <p className="mt-6 text-center">
                    <span
                      className="font-display text-5xl font-black tracking-tight text-white"
                      style={{ fontFamily: "var(--font-archivo)" }}
                    >
                      {plan.price}
                    </span>
                  </p>
                  {"priceNote" in plan && plan.priceNote ? (
                    <p className="mt-2 text-center text-sm text-slate-400">
                      ({plan.priceNote})
                    </p>
                  ) : null}
                  <div className="mt-4 flex-1 space-y-2 text-center">
                    {plan.lines.map((line) => (
                      <p key={line} className="text-sm leading-relaxed text-slate-300">
                        {line}
                      </p>
                    ))}
                  </div>
                  <a
                    href={plan.href}
                    className="mt-8 block w-full rounded-xl bg-forge-500 px-7 py-4 text-center text-base font-semibold text-slate-900 shadow-xl shadow-forge-500/25 transition-all hover:bg-forge-400"
                  >
                    {plan.cta}
                  </a>
                  <p className="mt-3 text-center text-xs leading-relaxed text-slate-400">
                    2-minute setup form first. You pay after you submit —
                    nothing is charged on this page.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mx-auto mt-10 max-w-3xl text-center">
          <p className="leading-relaxed text-slate-300">
            Every plan: Lucy answers 24/7, takes the message, emails you a
            summary after every call, and transfers the urgent calls you
            define during setup. 1,000 AI minutes a month included; extra
            minutes $0.20 each, billed monthly. Setup in 2–3 business days
            once onboarding and payment are complete.
          </p>
          <p className="mt-6 leading-relaxed text-slate-300">
            Prepaid plans are paid up front and are non-refundable once
            setup is complete and calls have started. Cancel any time
            before renewal and you won&apos;t be charged again; service
            runs to the end of your term. Monthly is month-to-month —
            cancel with 30 days&apos; notice. Unused minutes don&apos;t
            roll over.
          </p>
          <p className="mt-6 leading-relaxed text-slate-300">
            <strong className="font-semibold text-white">
              Now accepting Goldbacks.
            </strong>{" "}
            PennForge is a Goldback featured business. You can pay for any
            plan with Goldbacks by mail or in person — onboarding begins
            once your payment is received and processed. Prefer card?
            Stripe checkout works as usual.{" "}
            <a
              href="https://www.goldback.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forge-400 underline underline-offset-4 hover:text-white"
            >
              Learn about Goldbacks
            </a>
          </p>
          <ul className="mx-auto mt-8 grid max-w-2xl gap-x-8 gap-y-3 text-left sm:grid-cols-2">
            {pricing.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[0.95rem] text-slate-200">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge-500/20">
                  <Check size={13} className="text-forge-400" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 leading-relaxed text-slate-300">
            Prepaid plans renew at the same price.
          </p>
          <button
            type="button"
            onClick={openDemo}
            className="mt-8 rounded-xl border border-forge-500/40 px-7 py-3.5 text-base font-semibold text-forge-400 transition-all hover:bg-forge-500/10"
          >
            {ctaLabels.requestFreeDemo}
          </button>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            {pricing.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
