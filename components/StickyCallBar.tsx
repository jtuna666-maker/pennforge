import { Phone } from "lucide-react";
import { contact } from "@/lib/site-config";

/**
 * Mobile sticky call bar (audit Fix 11.3, Dec 30, 2026) — home page
 * only, shown below the 768px breakpoint so "Call Lucy" stays
 * thumb-reachable while scrolling. Respects the safe-area inset.
 * The spacer keeps the fixed bar from covering the footer bottom.
 */
export function StickyCallBar() {
  return (
    <>
      <div
        aria-hidden="true"
        className="h-[calc(4.5rem+env(safe-area-inset-bottom))] md:hidden"
      />
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/95 backdrop-blur-md md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex gap-3 px-4 py-3">
          <a
            href={contact.phoneHref}
            aria-label={`Call Lucy live at ${contact.phone}`}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-forge-500 px-5 text-base font-semibold text-slate-900 shadow-xl shadow-forge-500/25 transition-all hover:bg-forge-400"
          >
            <Phone size={18} aria-hidden="true" />
            Call Lucy live
          </a>
          <a
            href="#pricing"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 text-base font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
          >
            Pricing
          </a>
        </div>
      </nav>
    </>
  );
}
