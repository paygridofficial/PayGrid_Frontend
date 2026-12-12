const KEY = "paygrid:buyer:email";

/** Remember the email the buyer used at checkout (this browser only). */
export function saveBuyerEmail(email: string): void {
  try {
    localStorage.setItem(KEY, email.trim().toLowerCase());
  } catch {
    // storage unavailable: the buyer will be asked for their email instead
  }
}

export function getSavedBuyerEmail(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}