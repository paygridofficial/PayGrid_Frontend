import { env } from "@/config/env";
import type { AuthUser } from "@/types/auth";

export type RefreshResult = { accessToken: string; user?: AuthUser };

let inFlight: Promise<RefreshResult | null> | null = null;

// Shared on purpose: if several calls ask at once, only one request is sent.
export function refreshSession(): Promise<RefreshResult | null> {
  if (env.useMocks) return Promise.resolve(null);

  inFlight ??= fetch(`${env.apiBaseUrl}/auth/refresh`, { method: "GET" })
    .then((res) => (res.ok ? (res.json() as Promise<RefreshResult>) : null))
    .catch(() => null)
    .finally(() => {
      inFlight = null;
    });

  return inFlight;
}