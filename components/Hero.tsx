import { BadgeCheck, PhoneIncoming } from "lucide-react";
import { contact, hero } from "@/lib/site-config";

const benefitIcons = [PhoneIncoming, BadgeCheck, BadgeCheck, BadgeCheck, BadgeCheck];

/**
 * Hero — eyebrow, headline, Call Lucy primary CTA, proof strip.
 * Copy is centralized in lib/site-config.ts (audit Fix 6, Dec 30, 2026):
 * one primary action (call Lucy live), secondary pricing link, and a
 * tertiary "how it works" text link. No demo/onboarding CTAs here —
 * the header keeps Start Onboarding.
 */
export function Hero() {
  return (
    <section id="top" className="bg-blueprint relative overflow-hidden pt-16">
      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-forge-500/12 blur-[140px]" />
        <div className="absolute top-1/3 -left-40 h-[380px] w-[380px] rounded-full bg-navy-700/50 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24 lg:pb-24">
        {/* Copy */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-forge-500/30 bg-forge-500/10 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-forge-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-forge-400" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            className="mt-6 font-display text-[2.65rem] leading-[1.02] font-black tracking-tight text-white uppercase text-balance sm:text-6xl lg:text-[4.35rem]"
            style={{ fontFamily: "var(--font-archivo)" }}
          >
            {hero.headlineTop}{" "}
            <span className="text-forge-500">{hero.headlineAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            {hero.subcopy}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={contact.phoneHref}
              aria-label={`Call Lucy live at ${contact.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forge-500 px-7 py-3.5 text-base font-semibold text-slate-900 shadow-xl shadow-forge-500/25 transition-all hover:bg-forge-400 hover:shadow-forge-400/30"
            >
              <PhoneIncoming size={18} aria-hidden="true" />
              Call Lucy live — {contact.phone}
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
            >
              See pricing
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Free. No script, no sales pitch — just Lucy answering, live.
            Calls aren&apos;t recorded.
          </p>
          <p className="mt-3 text-sm">
            <a
              href="#how-it-works"
              className="font-semibold text-forge-400 underline underline-offset-4 hover:text-white"
            >
              How it works <span aria-hidden="true">↓</span>
            </a>
          </p>

          <ul
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-7"
            aria-label="Key benefits"
          >
            {hero.benefits.map((benefit, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <li key={benefit} className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Icon size={16} className="shrink-0 text-forge-400" aria-hidden="true" />
                  {benefit}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
