import type { ReactNode } from "react";

/**
 * Treasury-grade metric tile. `emphasis` anchors primary settlement figures
 * (such as Pending payout) on a deep-teal surface with subtle grid depth.
 */
export default function StatCard({
  id,
  label,
  value,
  caption,
  footer,
  emphasis = false,
}: {
  id: string;
  label: string;
  value: string;
  caption: string;
  footer?: ReactNode;
  emphasis?: boolean;
}) {
  return (
    <section
      aria-labelledby={id}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 ${
        emphasis
          ? "border-deep-teal bg-deep-teal text-warm-ivory shadow-[0_14px_34px_-14px_rgba(23,76,79,0.45)]"
          : "border-deep-teal/12 bg-white text-charcoal hover:border-ocean-teal/35 hover:shadow-[0_10px_28px_-16px_rgba(23,76,79,0.18)]"
      }`}
    >
      {/* Subtle architectural grid & ambient glow on emphasis card */}
      {emphasis && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-soft-mint/20 blur-2xl"
          />
        </>
      )}

      {/* Main Content Body */}
      <div className="relative z-10 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3
            id={id}
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.15em] ${
              emphasis ? "text-pale-sage/85" : "text-charcoal/55"
            }`}
          >
            {label}
          </h3>

          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125 ${
              emphasis
                ? "bg-soft-mint shadow-[0_0_8px_rgba(142,216,184,0.8)]"
                : "bg-ocean-teal/35 group-hover:bg-ocean-teal"
            }`}
          />
        </div>

        {/* Hero Figure */}
        <p
          className={`mt-4 font-heading text-3xl font-bold tracking-tight tabular-nums sm:text-[34px] sm:leading-none ${
            emphasis ? "text-warm-ivory" : "text-deep-teal"
          }`}
        >
          {value}
        </p>

        {/* Supporting Context */}
        <p
          className={`mt-3 text-xs leading-relaxed sm:text-[13px] ${
            emphasis ? "text-pale-sage/80" : "text-charcoal/65"
          }`}
        >
          {caption}
        </p>
      </div>

      {/* Distinct Bottom Ledger Strip */}
      {footer ? (
        <div
          className={`relative z-10 mt-auto border-t px-5 py-3 text-xs font-medium sm:px-6 ${
            emphasis
              ? "border-warm-ivory/12 bg-black/15 text-pale-sage"
              : "border-deep-teal/8 bg-warm-ivory/65 text-deep-teal"
          }`}
        >
          {footer}
        </div>
      ) : null}
    </section>
  );
}
