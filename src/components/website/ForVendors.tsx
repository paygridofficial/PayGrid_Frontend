import React from "react";
import { FileText, Lock } from "lucide-react";
import CheckList from "./CheckList";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const VENDOR_POINTS = [
  "Create payment links in seconds",
  "Know when payments are verified",
  "Track every order in one place",
  "Receive payouts after delivery confirmation",
];

function HeldBalanceCard() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-6 h-52 w-52 rounded-full bg-soft-mint/55 sm:-right-10 sm:h-60 sm:w-60"
      />

      <div className="relative rounded-2xl border border-soft-mint/40 bg-white p-6 shadow-xl shadow-deep-teal/10">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-lg bg-deep-teal text-warm-ivory"
        >
          <Lock className="h-4 w-4" />
        </span>

        <p className="mt-7 font-mono text-[10px] font-semibold tracking-[0.18em] text-ocean-teal uppercase">
          Amount currently held
        </p>
        <p className="mt-2 font-heading text-4xl font-bold tracking-tight text-deep-teal">
          ₦184,500
        </p>
        <p className="mt-1 text-sm text-charcoal/55">Across 4 active orders</p>

        <div
          aria-hidden="true"
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-pale-sage"
        >
          <div className="h-full w-[45%] rounded-full bg-ocean-teal" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-deep-teal/10 pt-5">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pale-sage text-deep-teal"
            >
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-charcoal">
                New order paid
              </p>
              <p className="truncate text-xs text-charcoal/55">
                PG-48291 · ₦48,000
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-pale-sage px-2.5 py-1 text-[11px] font-semibold text-deep-teal">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-ocean-teal"
            />
            Pending
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ForVendors() {
  return (
    <section
      id="for-vendors"
      className="scroll-mt-24 bg-background py-16 font-sans sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <HeldBalanceCard />
        </Reveal>

        <Reveal delay={0.08}>
          <SectionHeading
            align="left"
            badge="For Vendors"
            title="Sell More"
            highlight="Confidently."
            description="Create clear, professional payment experiences for customers you meet on Instagram, WhatsApp and everywhere in between."
          />
          <div className="mt-8">
            <CheckList items={VENDOR_POINTS} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}