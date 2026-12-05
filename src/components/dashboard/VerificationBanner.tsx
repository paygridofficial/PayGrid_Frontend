import { BadgeCheck, Clock } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import type { VerificationState } from "@/types/overview";

/**
 * Shown only until the vendor is verified.
 * Copy is a placeholder: finalise it after the "sell before verification, with a
 * cap and deadline" decision is made.
 */
export default function VerificationBanner({
  state,
}: {
  state: Exclude<VerificationState, "verified">;
}) {
  const isPending = state === "pending";

  const copy = isPending
    ? {
        badge: "In Review",
        title: "Verification in review",
        body: "We're checking your details and will let you know as soon as it's done.",
        cta: "View status",
      }
    : {
        badge: "Action Required",
        title: "Verify your account to get paid out",
        body: "You can start collecting payments now. Payouts are sent only to verified accounts.",
        cta: "Verify now",
      };

  const Icon = isPending ? Clock : BadgeCheck;

  return (
    <section
      aria-labelledby="verification-title"
      className={`relative overflow-hidden rounded-2xl border p-4 transition-colors sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-5 sm:py-4 ${
        isPending
          ? "border-ocean-teal/25 bg-pale-sage/85"
          : "border-deep-teal/25 bg-linear-to-r from-pale-sage via-pale-sage/90 to-soft-mint/20"
      }`}
    >
      {/* Left accent bar for quick visual scanning */}
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${
          isPending ? "bg-ocean-teal" : "bg-deep-teal"
        }`}
      />

      <div className="flex items-start gap-3.5 pl-2">
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
            isPending
              ? "border-ocean-teal/25 bg-warm-ivory text-ocean-teal"
              : "border-soft-mint/40 bg-deep-teal text-warm-ivory shadow-xs"
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="verification-title"
              className="font-heading text-base font-semibold tracking-tight text-deep-teal"
            >
              {copy.title}
            </h2>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                isPending
                  ? "bg-ocean-teal/15 text-ocean-teal"
                  : "bg-deep-teal/10 text-deep-teal"
              }`}
            >
              {copy.badge}
            </span>
          </div>

          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-charcoal/80">
            {copy.body}
          </p>
        </div>
      </div>

      <div className="mt-3 flex shrink-0 items-center justify-end pl-2 sm:mt-0 sm:pl-0">
        <ButtonLink
          href="/dashboard/verification"
          variant={isPending ? "secondary" : "primary"}
          className="w-full justify-center sm:w-auto"
        >
          {copy.cta}
        </ButtonLink>
      </div>
    </section>
  );
}
