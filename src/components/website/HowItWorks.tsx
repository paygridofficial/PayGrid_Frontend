import React from "react";
import { LayoutGrid, User } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const VENDOR_STEPS = [
  "Create an order",
  "Share your payment link",
  "Receive verified payment",
  "Deliver the item",
  "Get paid after confirmation",
];

const BUYER_STEPS = [
  "Open your order link",
  "Review your purchase",
  "Pay securely through Kora Pay",
  "Receive your delivery code",
  "Confirm delivery on arrival",
];

function StepList({
  steps,
  tone,
}: {
  steps: string[];
  tone: "dark" | "light";
}) {
  const dark = tone === "dark";

  return (
    <ol className="relative mt-9 space-y-6">
      {/* Connecting line, hidden behind the numbered circles */}
      <span
        aria-hidden="true"
        className={`absolute top-5 bottom-5 left-4.5 w-px ${
          dark ? "bg-soft-mint/30" : "bg-deep-teal/25"
        }`}
      />

      {steps.map((step, index) => (
        <li key={step} className="relative flex items-center gap-4">
          <span
            className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${
              dark
                ? "border-soft-mint/60 bg-deep-teal text-warm-ivory"
                : "border-deep-teal/50 bg-pale-sage text-deep-teal"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-sm font-semibold sm:text-[15px] ${
              dark ? "text-warm-ivory" : "text-charcoal"
            }`}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-background py-16 font-sans sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="How It Works"
            title="Simple transactions."
            highlight="Better experiences."
            description="Create an order, share a payment link and manage your transactions in one place. Buyers pay online and receive a delivery confirmation code to share once their order arrives."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-deep-teal p-7 sm:p-10">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-mint/20 text-soft-mint"
                >
                  <LayoutGrid className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-xl font-medium text-pale-sage">
                  For vendors
                </h3>
              </div>
              <StepList steps={VENDOR_STEPS} tone="dark" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-pale-sage p-7 sm:p-10">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-soft-mint/70 text-deep-teal"
                >
                  <User className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-xl font-medium text-deep-teal">
                  For buyers
                </h3>
              </div>
              <StepList steps={BUYER_STEPS} tone="light" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}