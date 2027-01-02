import type { Metadata } from "next";
import { SubpageHeader } from "@/components/SubpageHeader";

export const metadata: Metadata = {
  title: "Terms of Service — PennForge",
  description:
    "PennForge terms of service: plans, pricing, cancellation, and how Lucy works.",
  alternates: { canonical: "/terms-of-service" },
  openGraph: {
    title: "Terms of Service — PennForge",
    description:
      "PennForge terms of service: plans, pricing, cancellation, and how Lucy works.",
    url: "https://www.pennforge.app/terms-of-service",
    type: "website",
  },
};

export default function TermsOfService() {
  return (
    <main className="bg-navy-950">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SubpageHeader />
        <h1 className="font-display text-4xl font-black tracking-tight text-white">
          PennForge Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-slate-400">
          Effective date: December 29, 2026
        </p>
        <p className="mt-2 text-sm text-slate-400">
          PennForge is operated by Jesse Tunnicliff, sole proprietor, Troy,
          Pennsylvania.
        </p>
        <p className="mt-6 leading-relaxed text-slate-300">
          These terms govern your use of PennForge, an AI-powered phone
          receptionist for service businesses. By signing up for or using
          PennForge, you agree to these terms. If you do not agree, do not use
          the service.
        </p>
        <p className="mt-4 leading-relaxed text-slate-300">
          Contact us:{" "}
          <a href="mailto:jesse@pennforge.app" className="underline">jesse@pennforge.app</a>{" "}
          ·{" "}
          <a href="tel:+15705299998" className="underline">(570) 529-9998</a>
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">1. The service</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            PennForge answers calls to your business phone number using Lucy,
            our AI receptionist. Lucy greets callers, answers common questions
            about your business using information you provide, gathers the
            caller&apos;s name, callback number, and reason for calling,
            transfers calls to you or your team under rules you define during
            setup, and emails you a summary after every call. Lucy does not
            book appointments or dispatch work.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            2. Plans and pricing
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              <strong className="text-slate-200">Monthly plan:</strong> $199
              per month, plus a $99 one-time onboarding (setup) fee.
              Month-to-month; cancel with 30 days’ notice.
            </li>
            <li>
              <strong className="text-slate-200">6-Month plan:</strong> $1,074
              paid up front (works out to $179 per month). Onboarding fee
              waived.
            </li>
            <li>
              <strong className="text-slate-200">Yearly plan:</strong> $1,990
              paid up front (works out to $165.83 per month — 2 months free).
              Onboarding fee waived.
            </li>
            <li>
              <strong className="text-slate-200">Included minutes:</strong> 1,000 AI
              call minutes per month on every plan; unused minutes do not roll over
            </li>
            <li>
              <strong className="text-slate-200">Additional minutes:</strong> $0.20
              per minute over the included amount, billed monthly on every
              plan, including prepaid plans
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-300">
            Every plan includes the same service; only the billing differs.
            Prepaid plans renew at the same plan price unless PennForge gives
            at least 60 days’ notice of a price change before renewal.
            Monthly plan prices may change with at least 60 days’ notice
            before the change takes effect. Continued use after a price change
            means you accept the new price.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            3. Term and cancellation
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            <strong className="text-slate-200">Monthly plan:</strong> service
            is month-to-month. Either side may cancel with 30 days’ notice.
            Service continues until the end of the notice period.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            <strong className="text-slate-200">Prepaid plans (6-Month and
            Yearly):</strong> the plan fee is paid up front for the full term.
            Prepaid fees are non-refundable once setup is complete and calls
            have started. Cancelling a prepaid plan stops the renewal — you
            will not be charged again — and service continues until the end
            of the paid term. You may cancel any time before renewal at no
            fee. We will email you a reminder 7 days before a prepaid renewal
            charge so it never comes as a surprise.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            <strong className="text-slate-200">Refunds:</strong>{" "}
            {"The $99 onboarding fee is non-refundable once setup work has begun. If you cancel before setup work begins, we'll refund it in full."}{" "}
            Prepaid fees are non-refundable once setup is complete and calls
            have started. There are no mid-term downgrades or partial refunds
            on prepaid plans.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            <strong className="text-slate-200">Switching plans:</strong> you
            may switch from Monthly to a prepaid plan at any time; the prepaid
            term starts at the switch and onboarding already paid is not
            refunded. Switching from a prepaid plan to Monthly takes effect
            at the end of the prepaid term.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            4. Setup and your responsibilities
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            To use PennForge, you must:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              Provide accurate information about your business, services,
              service area, and hours
            </li>
            <li>
              Authorize PennForge to set up call forwarding and AI answering
              for the phone number you designate
            </li>
            <li>
              Keep your own phone service active; PennForge answers calls
              forwarded to it and does not replace your phone carrier
            </li>
            <li>Keep your contact and payment information up to date</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            5. How Lucy works — and her limits
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              Lucy is an artificial intelligence system. She may occasionally
              mishear a name, number, or detail. Please review messages before
              acting on them.
            </li>
            <li>
              Lucy identifies herself as an AI receptionist where required by
              law. You are responsible for complying with any laws that apply
              to your business’s calls and customer communications.
            </li>
            <li>
              <strong className="text-slate-200">
                PennForge is not an emergency service.
              </strong>{" "}
              Callers with an emergency should dial 911. Lucy is not a
              substitute for human staff for urgent or safety-critical matters.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">6. Acceptable use</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            You agree to use PennForge only for lawful purposes. You will not
            use it to harass, deceive, or defame anyone, to break the law, or
            to interfere with the service or its underlying systems.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">7. Availability</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            PennForge aims to answer calls around the clock, but uninterrupted
            service is not guaranteed. Maintenance, outages, or third-party
            service issues may occasionally interrupt service.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            8. Billing and payment
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              Monthly plan billing is monthly, in advance. Prepaid plans are
              billed up front for the full term and auto-renew at the same
              price at the end of the term unless cancelled before renewal.
              Additional-minutes (overage) charges are billed monthly on
              every plan. All charges go to the payment method you provide.
            </li>
            <li>
              If a payment fails, we will notify you, and service may be paused
              until payment is made.
            </li>
            <li>
              You are responsible for any taxes that apply to your purchase,
              except where the law says otherwise.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-300">
            <strong className="text-slate-200">Goldback payments.</strong> We
            accept Goldbacks by mail or in person for any plan. Your term and
            setup begin once payment is received and processed. Goldback
            payments follow the same refund and cancellation rules as card
            payments in Section 3.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">9. Liability</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            PennForge’s total liability for any claim related to the service
            will not exceed the fees you paid in the month before the claim
            arose. PennForge is not liable for indirect or consequential
            losses, including lost profits or lost business from a missed or
            mishandled call. Nothing in these terms limits liability that
            cannot be limited by law.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            10. Changes to the service or terms
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We may update the service or these terms from time to time.
            Material changes will be communicated with reasonable notice, and
            continued use after a change means you accept the updated terms.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">11. Governing law</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            These terms are governed by the laws of the Commonwealth of
            Pennsylvania.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">12. Contact</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            Questions about these terms:{" "}
            <a href="mailto:jesse@pennforge.app" className="underline">jesse@pennforge.app</a>{" "}
            ·{" "}
            <a href="tel:+15705299998" className="underline">(570) 529-9998</a>
          </p>
        </section>
      </div>
    </main>
  );
}
