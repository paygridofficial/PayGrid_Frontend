import { Lock } from "lucide-react";
import Button from "@/components/ui/Button";

const OrderTrackerBar = () => {
  return (
    <div className="mx-auto mt-10 w-full max-w-4xl rounded-2xl border border-soft-mint/65 bg-warm-ivory/95 px-5 py-5 text-left shadow-xs backdrop-blur-xs sm:px-7 sm:py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-sm font-semibold text-charcoal">
              Already made a purchase?
            </span>
            <span className="text-xs text-charcoal/70 sm:text-sm">
              Track your order, dispute or refund status.
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-charcoal/65">
            <Lock
              className="h-3.5 w-3.5 shrink-0 text-charcoal/60"
              aria-hidden="true"
            />
            <span>
              We&apos;ll verify access before showing private order
              information.
            </span>
          </div>
        </div>

        <Button
          href="/orders/track"
          variant="primary"
          size="md"
          className="shrink-0 rounded-xl px-8 sm:w-auto"
        >
          Track Order
        </Button>
      </div>
    </div>
  );
};

export default OrderTrackerBar;