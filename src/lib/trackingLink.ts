export function buildTrackingLink(trackingId: string): string {
  return `${window.location.origin}/orders/track/${encodeURIComponent(trackingId)}`;
}
