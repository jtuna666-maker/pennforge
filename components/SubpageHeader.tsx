import Link from "next/link";
import { Logo } from "./Logo";

/** Header for subpages (onboarding, legal): logo home link + back link. */
export function SubpageHeader() {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
      <Link href="/" aria-label="PennForge home" className="inline-flex">
        <Logo />
      </Link>
      <Link
        href="/"
        className="text-sm font-semibold text-forge-400 underline-offset-4 hover:text-white hover:underline"
      >
        ← Back to PennForge
      </Link>
    </div>
  );
}
