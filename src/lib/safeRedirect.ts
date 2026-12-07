// Only follow checkout links that point at Kora over HTTPS. The link comes from
// an API response, so it is checked before the browser is sent anywhere.
export function isTrustedCheckoutUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "korapay.com" || url.hostname.endsWith(".korapay.com"))
    );
  } catch {
    return false;
  }
}
