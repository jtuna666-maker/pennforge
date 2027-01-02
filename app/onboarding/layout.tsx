import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Start Onboarding — PennForge AI Receptionist",
  description:
    "Set up Lucy for your shop in 2–3 business days. Keep your number; 1,000 minutes included. Monthly $199 + $99 onboarding, prepaid plans available.",
  alternates: {
    canonical: "/onboarding",
  },
  openGraph: {
    title: "Start Onboarding — PennForge AI Receptionist",
    description:
      "Set up Lucy for your shop in 2–3 business days. Keep your number; 1,000 minutes included. Monthly $199 + $99 onboarding, prepaid plans available.",
    url: "https://www.pennforge.app/onboarding",
    type: "website",
  },
};

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return children;
}
