"use client";

import React from "react";
import Link from "next/link";
import OrderTrackerBar from "@/components/website/OrderTrackerBar";
import TrustBadge from "./TrustBadge";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-background pt-28 pb-16 font-sans sm:pt-32 sm:pb-20">
      {/* Two-sided mint ambient glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Left-side mint glow */}
        <div className="absolute top-16 -left-24 h-105 w-105 rounded-full bg-soft-mint/45 blur-[95px] sm:top-12 sm:-left-16 sm:h-135 sm:w-135 sm:blur-[115px]" />
        {/* Right-side mint glow */}
        <div className="absolute top-16 -right-24 h-105 w-105 rounded-full bg-soft-mint/45 blur-[95px] sm:top-12 sm:-right-16 sm:h-135 sm:w-135 sm:blur-[115px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Trust Pill with curved side bracket accents */}
        <TrustBadge label="Vendor to Buyer Trust" />

        {/* Headline */}
        <h1 className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.13]">
          Buy with confidence.
          <span className="mt-1 block">
            Sell with{" "}
            <span className="text-ocean-teal">peace of mind.</span>
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-[15px]">
          Whether you&apos;re shopping online or running a business on social
          media, PayGrid makes every transaction more transparent. Pay securely,
          confirm delivery and give both sides peace of mind.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/signup"
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-deep-teal px-7 text-sm font-semibold text-warm-ivory shadow-md shadow-deep-teal/20 transition-all hover:bg-ocean-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
          >
            <span>Start selling</span>
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>

          <Link
            href="/#how-it-works"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-soft-mint bg-background px-7 text-sm font-semibold text-deep-teal transition-colors hover:bg-pale-sage/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
          >
            How it works
          </Link>
        </div>

        {/* Order Tracking Card */}
        <OrderTrackerBar />
      </div>
    </section>
  );
};

export default Hero;