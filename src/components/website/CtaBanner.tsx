import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import TrustBadge from "./TrustBadge";

export default function CtaBanner() {
  return (
    <section className="bg-background px-4 pb-16 font-sans sm:px-6 sm:pb-24 lg:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-ocean-teal px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="flex justify-center">
            <TrustBadge label="Get Started" />
          </div>

          <h2 className="mx-auto mt-6 max-w-xl font-heading text-3xl font-bold tracking-tight text-warm-ivory sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            Ready for a better way to buy and sell?
          </h2>
          <p className="mt-4 text-sm text-pale-sage/90 sm:text-[15px]">
            Bring more confidence to every transaction with PayGrid.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/auth/register"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-warm-ivory px-7 text-sm font-semibold text-deep-teal transition-colors hover:bg-pale-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory sm:w-auto"
            >
              Get Started as a Vendor
            </Link>
            <Link
              href="/home#track-order"
              className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-warm-ivory/60 px-7 text-sm font-semibold text-warm-ivory transition-colors hover:bg-warm-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory sm:w-auto"
            >
              Track an Order
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}