import { REFERENCE_CODE_REGEX } from "@/config/constants";
import { normalizeOrderReference } from "@/validation/orderTracking";
import type { TrackedOrder } from "@/types/order";

const LAGOS = "Africa/Lagos";

/** Where the buyer's email lives between the email and code steps (this tab only). */
export const trackingEmailKey = (reference: string) =>
  `paygrid:track:email:${reference}`;
/** The verified order is kept for this tab only: the code is single-use, so it cannot be fetched again. */
export const trackedOrderKey = (reference: string) =>
  `paygrid:track:order:${reference}`;

export function parseTrackedOrder(raw: string | null): TrackedOrder | null {
  if (!raw) return null;
  try {
    const order = JSON.parse(raw) as TrackedOrder;
    return typeof order?.reference === "string" && Array.isArray(order.events)
      ? order
      : null;
  } catch {
    return null;
  }
}

/** Returns a clean reference like "PG-2519", or null if the value is not one. */
export function getValidReference(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const normalized = normalizeOrderReference(raw);
  return REFERENCE_CODE_REGEX.test(normalized) ? normalized : null;
}

export const trackStepUrl = (
  step: "" | "verify" | "otp",
  reference?: string,
): string => {
  const base = step ? `/orders/track/${step}` : "/orders/track";
  return reference ? `${base}?ref=${encodeURIComponent(reference)}` : base;
};

export function getErrorStatus(error: unknown): number | undefined {
  if (typeof error === "object" && error !== null && "status" in error) {
    const status = (error as { status: unknown }).status;
    return typeof status === "number" ? status : undefined;
  }
  return undefined;
}

/** "3 December, 2026" */
export function formatLongDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: LAGOS,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("day")} ${get("month")}, ${get("year")}`;
}

/** "10:45 am" */
export function formatTime12h(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: LAGOS,
  })
    .format(date)
    .replace(/[\u202f\u00a0]/g, " ")
    .toLowerCase();
}