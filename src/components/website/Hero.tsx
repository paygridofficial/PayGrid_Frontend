"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import OrderTrackerBar from "@/components/website/OrderTrackerBar";
import TrustBadge from "./TrustBadge";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: HERO_EASE,
    },
  },
};

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-background pt-28 pb-16 font-sans sm:pt-32 sm:pb-20">
      {/* Ambient mint washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: HERO_EASE }}
          className="absolute top-16 -left-24 h-105 w-105 rounded-full bg-soft-mint/35 blur-[95px] sm:top-12 sm:-left-16 sm:h-135 sm:w-135 sm:blur-[115px]"
        />
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: HERO_EASE }}
          className="absolute top-16 -right-24 h-105 w-105 rounded-full bg-soft-mint/35 blur-[95px] sm:top-12 sm:-right-16 sm:h-135 sm:w-135 sm:blur-[115px]"
        />
      </div>

      <motion.div
        variants={prefersReducedMotion ? undefined : containerVariants}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants}>
          <TrustBadge label="Vendor to Buyer Trust" />
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mx-auto mt-6 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl lg:text-[54px] lg:leading-[1.13]"
        >
          Buy with confidence.
          <span className="mt-1 block">
            Sell with <span className="text-ocean-teal">peace of mind.</span>
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-[15px]"
        >
          Whether you&apos;re shopping online or running a business on social
          media, PayGrid makes every transaction more transparent. Pay securely,
          confirm delivery and give both sides peace of mind.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.15, ease: HERO_EASE }}
          >
            <Button
              href="/auth/register"
              variant="primary"
              size="lg"
              className="group whitespace-nowrap px-7"
            >
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span>Start selling</span>
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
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
              </span>
            </Button>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.15, ease: HERO_EASE }}
          >
            <Button
              href="/home#how-it-works"
              variant="secondary"
              size="lg"
              className="whitespace-nowrap px-7"
            >
              How it works
            </Button>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <OrderTrackerBar />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
