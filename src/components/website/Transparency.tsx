import React from "react";
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  Lock,
  PackageCheck,
  Wallet,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STEPS = [
  { label: "Order created", icon: FileText },
  { label: "Payment verified", icon: BadgeCheck },
  { label: "Order held", icon: Lock },
  { label: "Delivery confirmed", icon: PackageCheck },
  { label: "Payout released", icon: Wallet },
];

const DISPUTE_PATH = [
  "Order held",
  "Dispute opened",
  "PayGrid review",
  "Release or refund",
];

export default function Transparency() {
  return (
    <section className="bg-pale-sage/60 py-16 font-sans sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Transparency"
            title="Every step, clearly"
            highlight="accounted for."
            description="Two clear paths. No confusing balances or hidden status changes."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <ol className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.label}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-teal text-warm-ivory"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="text-sm font-medium text-charcoal">
                    {step.label}
                  </span>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl bg-ocean-teal px-5 py-4 text-xs text-warm-ivory sm:text-[13px]">
            <span className="text-pale-sage/80">When there&apos;s an issue</span>
            {DISPUTE_PATH.map((item, index) => (
              <React.Fragment key={item}>
                <span className="font-semibold">{item}</span>
                {index < DISPUTE_PATH.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-pale-sage/70"
                  />
                ) : null}
              </React.Fragment>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}