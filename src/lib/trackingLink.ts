export function buildTrackingLink(trackingId: string): string {
  return `${window.location.origin}/track/${encodeURIComponent(trackingId)}`;
}
