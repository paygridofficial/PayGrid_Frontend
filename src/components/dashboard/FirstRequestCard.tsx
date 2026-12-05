import { Plus, MoveRight, ShieldCheck } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";

const STEPS = [
  {
    code: "01",
    title: "Create the request",
    body: "Enter the item and the amount.",
    highlight: true,
  },
  {
    code: "02",
    title: "Share the link",
    body: "Send it to your buyer on WhatsApp, Instagram or anywhere you chat.",
    highlight: false,
  },
  {
    code: "03",
    title: "Get paid",
    body: "We confirm the payment, and pay you out after delivery.",
    highlight: false,
  },
];

/** Empty state for a vendor with no activity yet. */
export default function FirstRequestCard() {
  return (
    <section
      aria-labelledby="first-request-title"
      className="relative overflow-hidden rounded-2xl border border-deep-teal/15 bg-warm-ivory shadow-sm"
    >
      {/* Subtle top ledger accent strip */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-linear-to-r from-deep-teal via-ocean-teal to-soft-mint"
      />

      <div className="p-6 sm:p-8">
        {/* Top header row */}
        <div className="flex flex-col justify-between gap-4 border-b border-deep-teal/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-ocean-teal/20 bg-pale-sage/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-deep-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-ocean-teal" />
              <span>First Request</span>
            </div>

            <h2
              id="first-request-title"
              className="mt-3 font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-[28px]"
            >
              Create your first payment request
            </h2>

            <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
              Get paid with certainty in three steps.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-soft-mint/50 bg-pale-sage/50 px-3 py-2 text-xs font-medium text-deep-teal sm:self-auto">
            <ShieldCheck className="h-4 w-4 shrink-0 text-ocean-teal" />
            <span>Protected until delivery</span>
          </div>
        </div>

        {/* Three-step flow */}
        <ol className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className={`group relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 ${
                step.highlight
                  ? "border-ocean-teal/35 bg-linear-to-b from-pale-sage/85 to-pale-sage/40 shadow-2xs"
                  : "border-deep-teal/10 bg-white/75 hover:border-ocean-teal/30 hover:bg-pale-sage/35"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-mono text-xs font-bold tracking-wider transition-colors ${
                      step.highlight
                        ? "bg-deep-teal text-warm-ivory"
                        : "bg-pale-sage text-deep-teal group-hover:bg-deep-teal group-hover:text-warm-ivory"
                    }`}
                  >
                    {step.code}
                  </span>

                  {index < STEPS.length - 1 && (
                    <MoveRight
                      aria-hidden="true"
                      className="hidden h-4 w-4 text-ocean-teal/45 transition-transform duration-200 group-hover:translate-x-0.5 md:block"
                    />
                  )}
                </div>

                <h3 className="mt-4 font-heading text-base font-bold text-deep-teal">
                  {step.title}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Action footer */}
        <div className="mt-7 flex flex-col items-stretch justify-between gap-4 border-t border-deep-teal/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-charcoal/65">
            Ready to collect? Generate a payment link in under a minute.
          </p>

          <ButtonLink
            href="/dashboard/payment-requests/new"
            className="w-full justify-center sm:w-auto"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            <span>Create payment request</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
