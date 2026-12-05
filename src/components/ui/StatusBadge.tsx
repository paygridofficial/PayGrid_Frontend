import {
  STATUS_TONE,
  VENDOR_STATUS_LABEL,
  type StatusTone,
} from "@/config/constants";
import type { OrderStatus } from "@/types/overview";

// Full class strings so Tailwind can see them. All pairs measured at 6.8:1 or better.
const TONE_CLASS: Record<StatusTone, string> = {
  neutral: "bg-charcoal/6 text-charcoal",
  action: "bg-deep-teal text-warm-ivory",
  progress: "bg-pale-sage text-deep-teal",
  done: "bg-soft-mint/25 text-deep-teal",
  alert: "bg-warning-soft text-warning",
};

export default function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${TONE_CLASS[STATUS_TONE[status]]}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {VENDOR_STATUS_LABEL[status]}
    </span>
  );
}
