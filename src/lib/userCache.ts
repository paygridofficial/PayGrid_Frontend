import type { AuthUser, AuthWallet } from "@/types/auth";

const KEY = "paygrid:user";

type CachedSession = {
  user: AuthUser;
  wallet: AuthWallet | null;
};

export function readCachedSession(): CachedSession | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CachedSession) : null;
  } catch {
    return null;
  }
}

export function writeCachedSession(session: CachedSession | null) {
  try {
    if (session) {
      localStorage.setItem(KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(KEY);
    }
  } catch {
    // Ignore localStorage errors.
  }
}
