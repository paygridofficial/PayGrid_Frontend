import React from "react";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import PaygridLogo from "@/components/ui/PaygridLogo";

// Public shell for buyers tracking an order: no sidebar and no login guard.
export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate min-h-dvh overflow-x-clip bg-background text-charcoal">
      <div className="fixed inset-x-0 top-0 z-30 mx-auto max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6">
        <header className="flex items-center justify-between rounded-md border border-soft-mint/55 bg-warm-ivory/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(15,42,46,0.05)] backdrop-blur-xs sm:rounded-3xl sm:px-6 sm:py-3">
          <Link href="/" aria-label="Paygrid Home">
            <PaygridLogo />
          </Link>

          <Link
            href="/#help-faqs"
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

      <main className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6 sm:pt-28">
        {children}
      </main>
    </div>
  );
}