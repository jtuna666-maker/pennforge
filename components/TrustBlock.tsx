import { Mail, Phone } from "lucide-react";
import { contact } from "@/lib/site-config";
import { Reveal } from "./Reveal";

/**
 * Trust block (audit Fix 2, Dec 30, 2026) — founder note plus a clearly
 * labeled sample call summary. No testimonials or invented proof: the
 * live demo line and the sample summary are the proof until real
 * customers agree to be quoted.
 */
export function TrustBlock() {
  return (
    <section
      id="about-jesse"
      aria-labelledby="trust-heading"
      className="relative scroll-mt-20 bg-navy-950 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-forge-400 uppercase">
              About Jesse
            </p>
            <h2
              id="trust-heading"
              className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white text-balance sm:text-5xl"
              style={{ fontFamily: "var(--font-archivo)" }}
            >
              Built by a person. Answered by Lucy.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              PennForge is run by Jesse Tunnicliff, a sole proprietor in
              Troy, Pennsylvania. When you sign up, Jesse sets Lucy up for
              your shop, tests her with you, and is the person who answers
              if you need help. No call center, no ticket queue.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-300">
              <strong className="font-semibold text-white">
                Don&apos;t take our word for it — call Lucy.
              </strong>{" "}
              She&apos;ll answer live, right now, the same way she answers
              for a shop:{" "}
              <a
                href={contact.phoneHref}
                className="font-semibold whitespace-nowrap text-forge-400 hover:text-white"
              >
                {contact.phone}
              </a>
              . It&apos;s free.
            </p>
            <a
              href={contact.phoneHref}
              aria-label={`Call Lucy live at ${contact.phone}`}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-forge-500 px-7 py-3.5 text-base font-semibold text-slate-900 shadow-xl shadow-forge-500/25 transition-all hover:bg-forge-400 hover:shadow-forge-400/30"
            >
              <Phone size={18} aria-hidden="true" />
              Call Lucy live — {contact.phone}
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <article
              aria-label="Sample call summary email"
              className="rounded-3xl border border-white/10 bg-navy-900/70 p-7 shadow-2xl sm:p-8"
            >
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-forge-400 uppercase">
                <Mail size={15} aria-hidden="true" />
                What lands in your inbox after every call{" "}
                <span className="text-slate-400 normal-case">(sample)</span>
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">
                New call — [Your Business Name]
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Tue 7:42 a.m. · 1 min 38 sec
              </p>
              <dl className="mt-5 space-y-3 leading-relaxed text-slate-300">
                <div>
                  <dt className="inline font-semibold text-white">Caller: </dt>
                  <dd className="inline">Mike R. · (570) 555-0142</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">Needs: </dt>
                  <dd className="inline">
                    Water heater leaking in basement. Wants a callback this
                    morning.
                  </dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-white">
                    Asked for:{" "}
                  </dt>
                  <dd className="inline">Earliest visit today.</dd>{" "}
                  <dt className="inline font-semibold text-white">
                    Urgency:{" "}
                  </dt>
                  <dd className="inline">Same-day.</dd>
                </div>
              </dl>
              <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-400 italic">
                Lucy took this message. Call Mike back to set the time —
                Lucy doesn&apos;t book appointments.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
