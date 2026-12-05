"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const FAQS = [
  {
    question: "What is PayGrid?",
    answer:
      "PayGrid helps vendors and buyers trade online with confidence. A vendor creates an order and shares a payment link, the buyer pays securely, and the money is only released to the vendor once the buyer confirms delivery.",
  },
  {
    question: "How does PayGrid protect buyers?",
    answer:
      "Your payment is held by PayGrid, not sent straight to the vendor. You receive a private delivery code, and you only share it once your item has arrived. If something goes wrong, you can open a dispute.",
  },
  {
    question: "How do vendors receive their money?",
    answer:
      "Once the buyer confirms delivery with their delivery code, your payout is released to the bank account you added during verification. You can follow every order's status from your dashboard.",
  },
  {
    question: "Do buyers need to create an account?",
    answer:
      "No. Buyers open the order link they receive, review the purchase and pay through secure checkout. They can track their order any time using the order reference number.",
  },
  {
    question: "What happens if my order doesn't arrive?",
    answer:
      "Don't share your delivery code. Open a dispute and our team will review the order. Depending on the outcome, the money is either released to the vendor or refunded to you.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="help-faqs"
      className="scroll-mt-24 bg-background py-16 font-sans sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            badge="Help Center"
            title="Questions, answered"
            highlight="clearly."
            description="Everything you need to understand how PayGrid works."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="divide-y divide-deep-teal/10 border-y border-deep-teal/10">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-button-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold text-charcoal transition-colors hover:text-ocean-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <Minus
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-ocean-teal"
                        />
                      ) : (
                        <Plus
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-charcoal/60"
                        />
                      )}
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-charcoal/70">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}