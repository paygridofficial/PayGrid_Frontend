export function buildBuyerLink(reference: string): string {
  return `${window.location.origin}/pay/${encodeURIComponent(reference)}`;
}
