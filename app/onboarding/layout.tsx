import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Start Onboarding — PennForge",
  description:
    "Tell us about your business and how you want calls handled, and we'll get Lucy set up for you.",
  alternates: {
    canonical: "/onboarding",
  },
};

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return children;
}
