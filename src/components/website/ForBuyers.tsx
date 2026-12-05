import React from "react";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import CheckList from "./CheckList";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const BUYER_POINTS = [
  "Pay through secure Kora checkout",
  "Get verified payment confirmation",
  "Receive a private delivery code",
  "Open and track a dispute when needed",
];

const SAMPLE_CODE = "482916";

function DeliveryCodeCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <span
        aria-hidden="true"
        className="absolute -top-10 -right-6 h-52 w-52 rounded-full bg-soft-mint/55 sm:-right-12 sm:h-64 sm:w-64"
      />

      <div className="relative rounded-2xl border border-soft-mint/40 bg-white p-6 text-center shadow-xl shadow-deep-teal/10 sm:p-8">
        <span
          aria-hidden="true"
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pale-sage text-ocean-teal"
        >
          <ShieldCheck className="h-6 w-6" />
        </span>

        <p className="mt-4 font-mono text-[10px] font-semibold tracking-[0.18em] text-charcoal/50 uppercase">
          Order Protected
        </p>
        <h3 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-charcoal">
          Your payment is confirmed
        </h3>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-charcoal/60">
          Keep your delivery code private until your item arrives.
        </p>

        <div
          role="img"
          aria-label={`Example delivery code ${SAMPLE_CODE.split("").join(" ")}`}
          className="mt-6 flex justify-center gap-3 rounded-xl border-2 border-dashed border-soft-mint bg-pale-sage/50 py-5 font-mono text-3xl font-semibold text-deep-teal sm:gap-4"
        >
          {SAMPLE_CODE.split("").map((digit, index) => (
            <span key={index} aria-hidden="true">
              {digit}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-pale-sage text-deep-teal"
          >
            <Lock className="h-4 w-4" />
          </span>
          <p className="text-xs font-semibold text-charcoal/70">
            Only share after delivery
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ForBuyers() {
  return (
    <section
      id="for-buyers"
      className="scroll-mt-24 bg-background py-16 font-sans sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            badge="For Buyers"
            title="Shop With Greater"
            highlight="Confidence."
            description="Know exactly where your order stands, from secure payment to delivery and get help if something goes wrong."
          />
          <div className="mt-8">
            <CheckList items={BUYER_POINTS} />
          </div>
          <div className="mt-9">
            <Button
              href="/home#track-order"
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Track Your Order
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <DeliveryCodeCard />
        </Reveal>
      </div>
    </section>
  );
}