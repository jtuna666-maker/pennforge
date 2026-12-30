import type { Metadata } from "next";
import Link from "next/link";
import { contact } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Page not found — PennForge",
  description:
    "That page isn't here, but Lucy is. Call her live at (570) 529-9998 or head back to PennForge.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="bg-blueprint flex flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6"
    >
      <p className="font-display text-sm font-bold tracking-widest text-forge-400 uppercase">
        PennForge · 404
      </p>
      <h1 className="font-display mt-4 max-w-2xl text-4xl font-extrabold text-white sm:text-5xl">
        That page missed its call.
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
        The page you&rsquo;re looking for isn&rsquo;t here — but Lucy is. Call
        her live at{" "}
        <a
          href={contact.phoneHref}
          className="font-semibold whitespace-nowrap text-forge-400 hover:text-forge-500"
        >
          {contact.phone}
        </a>
        , or head back home.
      </p>
      <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center justify-center rounded-lg bg-forge-500 px-6 py-3 text-base font-semibold text-slate-900 transition-colors hover:bg-forge-400"
        >
          Back to PennForge
        </Link>
        <Link
          href="/#pricing"
          className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
        >
          See pricing
        </Link>
        <Link
          href="/onboarding"
          className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
        >
          Start onboarding
        </Link>
      </div>
    </main>
  );
}
