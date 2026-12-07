import React from "react";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import PaygridLogo from "@/components/ui/PaygridLogo";

// Public shell for buyers: no sidebar and no login guard.
export default function PayLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-pale-sage/65 text-charcoal">
      {/* Soft Mint & Sage Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-soft-mint/20 blur-3xl" />
        <div className="absolute right-1/6 bottom-0 h-112 w-md rounded-full bg-ocean-teal/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,250,248,0.75)_0%,rgba(232,240,236,0.35)_65%,transparent_100%)]" />
      </div>

      {/* Fixed Floating Pill Header */}
      <div className="fixed inset-x-0 top-0 z-30 mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6">
        <header className="flex items-center justify-between rounded-md border border-soft-mint/55 bg-warm-ivory/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(15,42,46,0.05)] backdrop-blur-xs sm:rounded-3xl sm:px-6 sm:py-3">
          <PaygridLogo />

          <Link
            href="/help"
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-charcoal/70 transition-colors hover:bg-pale-sage/60 hover:text-deep-teal sm:text-sm"
          >
            <HelpCircle
              className="h-4 w-4 text-charcoal/60"
              aria-hidden="true"
            />
            <span>Need Help?</span>
          </Link>
        </header>
      </div>

      <main className="mx-auto max-w-5xl px-4 pt-24 pb-8 sm:pt-28 sm:pb-10">
        {children}
      </main>
    </div>
  );
}
