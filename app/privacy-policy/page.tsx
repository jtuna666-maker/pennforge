import type { Metadata } from "next";
import { SubpageHeader } from "@/components/SubpageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy — PennForge",
  description:
    "PennForge privacy policy: what information we collect, how we use it, and what choices you have.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy — PennForge",
    description:
      "PennForge privacy policy: what information we collect, how we use it, and what choices you have.",
    url: "https://www.pennforge.app/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="bg-navy-950">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SubpageHeader />
        <h1 className="font-display text-4xl font-black tracking-tight text-white">
          PennForge Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-slate-400">
          Effective date: January 1, 2027
        </p>
        <p className="mt-2 text-sm text-slate-400">
          PennForge is operated by Jesse Tunnicliff, sole proprietor, Troy,
          Pennsylvania.
        </p>
        <p className="mt-6 leading-relaxed text-slate-300">
          PennForge provides an AI-powered phone receptionist for service
          businesses such as plumbers, HVAC companies, and other home-service
          pros. This policy explains what information we collect, how we use
          it, and what choices you have.
        </p>
        <p className="mt-4 leading-relaxed text-slate-300">
          Contact us:{" "}
          <a href="mailto:jesse@pennforge.app" className="underline">jesse@pennforge.app</a>{" "}
          ·{" "}
          <a href="tel:+15705299998" className="underline">(570) 529-9998</a>
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            1. Information we collect
          </h2>
          <p className="mt-3 font-semibold text-slate-200">
            From our business customers:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>Your name, business name, phone number, and email address</li>
            <li>The phone number you want PennForge to answer</li>
            <li>
              Information about your services, service area, and hours, so Lucy
              can answer callers accurately
            </li>
            <li>Billing information, handled through our payment provider (see Section 4)</li>
          </ul>
          <p className="mt-6 font-semibold text-slate-200">
            From callers to your business:
          </p>
          <p className="mt-2 leading-relaxed text-slate-300">
            When someone calls your PennForge-covered number, Lucy may collect:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>The caller’s name and callback number</li>
            <li>The reason for their call and any details they choose to share</li>
            <li>The date, time, and length of the call</li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-300">
            This information is passed to you, the business, so you can follow
            up. PennForge does not use caller information to contact callers
            for its own marketing.
          </p>
          <p className="mt-6 font-semibold text-slate-200">
            From website visitors:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              Information you submit through our demo-request form (name,
              business, phone, email, and message)
            </li>
            <li>
              Basic technical information our website host records automatically,
              such as browser type and pages visited
            </li>
            <li>
              Analytics data from Google Analytics (see Section 3)
            </li>
            <li>
              If you arrive through a partner/affiliate link, a referral
              cookie that identifies the partner who sent you (see Section 3)
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            2. How we use information
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We use the information we collect to:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>Provide the receptionist service and email call summaries to you</li>
            <li>Set up and manage your account and billing</li>
            <li>Respond to your questions and demo requests</li>
            <li>Operate, maintain, and improve the service</li>
            <li>Comply with the law</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            3. How information is shared
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We share information only as needed to run the service:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              <strong className="text-slate-200">Phone provider (Twilio):</strong>{" "}
              carries calls to and from Lucy and provides call records
            </li>
            <li>
              <strong className="text-slate-200">AI provider (OpenAI):</strong>{" "}
              powers Lucy’s understanding and replies during calls
            </li>
            <li>
              <strong className="text-slate-200">Voice provider (ElevenLabs):</strong>{" "}
              generates Lucy’s speaking voice
            </li>
            <li>
              <strong className="text-slate-200">Hosting providers (Microsoft Azure, Vercel):</strong>{" "}
              run the voice service and website
            </li>
            <li>
              <strong className="text-slate-200">Email provider (Resend):</strong>{" "}
              delivers call summaries, demo-request, and service emails
            </li>
            <li>
              <strong className="text-slate-200">Analytics (Google Analytics):</strong>{" "}
              measures website visits (pages viewed, approximate location,
              device/browser) so we can improve the site. It does not receive
              caller information or call content.
            </li>
            <li>
              <strong className="text-slate-200">Affiliate tracking (Affitor):</strong>{" "}
              if you arrive through a partner link, Affitor sets a referral
              cookie and receives the click identifier and, when you submit
              onboarding, your email address, so the partner who referred you
              can be credited. It does not receive caller information or call
              content.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-300">
            These providers may only use the information to perform their
            services for PennForge. We do <strong className="text-slate-200">not</strong> sell
            your information or caller information to anyone. We may also share
            information if required by law or to protect the safety and rights
            of PennForge, its customers, or others.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">4. Payments</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            Payments are processed by Stripe, our payment provider. PennForge
            does not receive or store your full card number.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">5. Call handling</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            Lucy is an AI receptionist. She identifies herself as an AI
            receptionist where required by law. Call audio is processed in real
            time so Lucy can understand the caller. PennForge does not record
            or store call audio.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            Call records and event logs — such as the numbers involved, the
            time, and the duration of a call — are kept by our phone provider
            for 13 months by default.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            6. Google Calendar (appointment booking)
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            Appointment booking is optional. If you connect your Google
            Calendar, PennForge accesses your calendar only to provide booking:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-300">
            <li>
              We check your free/busy times so Lucy only offers appointment
              slots that are actually open.
            </li>
            <li>
              When a caller books, Lucy creates an appointment event on your
              calendar with the caller&apos;s name, callback number, and reason
              for the visit.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-slate-300">
            We do not use your Google Calendar data for advertising, and we do
            not sell it or share it with anyone else. We do not use Google
            Calendar data to train AI models. Your calendar connection token is
            stored encrypted on our server.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            You can disconnect Google Calendar at any time from your Google
            Account permissions page, or by contacting{" "}
            <a href="mailto:jesse@pennforge.app" className="underline">jesse@pennforge.app</a>.
            Disconnecting stops booking and we delete the stored connection
            token.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            PennForge&apos;s use and transfer of information received from
            Google APIs will adhere to the Google API Services User Data
            Policy, including the Limited Use requirements.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">7. Data retention</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We keep information only as long as needed to provide the service
            and for a reasonable period afterward, for example to handle
            billing questions. You may ask us to delete your information (see
            Section 9); we will honor deletion requests except where the law
            requires us to keep something. Note that call records held by our
            phone provider follow the provider’s own retention period (see
            Section 5), which PennForge does not control.
          </p>
          <p className="mt-3 leading-relaxed text-slate-300">
            Call summary emails are kept as part of providing the service and
            for a reasonable period afterward, for example to handle billing
            or service questions. You may ask us to delete call summaries we
            hold (see Section 9).
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">8. Security</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We use reasonable technical and organizational measures to protect
            information. No system is completely secure, and we cannot guarantee
            absolute security.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            9. Your choices and rights
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            You may ask us to access, correct, or delete your information by
            contacting jesse@pennforge.app. We will respond within a reasonable
            time.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">10. Children</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            PennForge is a business service and is not directed at children
            under 13. We do not knowingly collect information from children
            under 13.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-white">
            11. Changes to this policy
          </h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            We may update this policy from time to time. The updated version
            will be posted on our website with a new effective date. Continued
            use of the service after a change means you accept the updated
            policy.
          </p>
        </section>
      </div>
    </main>
  );
}
