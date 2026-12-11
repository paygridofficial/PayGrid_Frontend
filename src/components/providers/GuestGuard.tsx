"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks/useSelector";
import { useHydrated } from "@/lib/useHydrated";
import { homeFor } from "@/lib/roles";

/**
 * Pages that are only for signed-out visitors (landing page, login, register...).
 * A signed-in user is sent back to their own workspace (vendors to the dashboard,
 * admins to the admin area) and has to log out first.
 */

// The login page shows a short success message before it navigates. It pauses
// the redirect so that message (and the role-aware destination) is not skipped.
let redirectPaused = false;
export function pauseGuestRedirect(paused: boolean) {
  redirectPaused = paused;
}

export default function GuestGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const status = useAppSelector((state) => state.session.status);
  const user = useAppSelector((state) => state.session.user);

  const isAuthenticated = status === "authenticated";
  // A cached user means a session probably exists, so hide the page while it is confirmed.
  const isConfirming = status === "unknown" && user !== null;

  useEffect(() => {
    if (!isAuthenticated || redirectPaused) return;
    router.replace(homeFor(user));
  }, [isAuthenticated, user, router]);

  // Only hide after hydration, so the first client render matches the server HTML
  const hidden = hydrated && ((isAuthenticated && !redirectPaused) || isConfirming);

  return (
    <>
      <div inert={hidden || undefined} aria-hidden={hidden || undefined}>
        {children}
      </div>
      {hidden && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-3 bg-warm-ivory px-6 text-charcoal"
        >
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-pale-sage border-t-ocean-teal" />
          <p className="text-sm font-medium text-deep-teal">Taking you to your dashboard</p>
        </div>
      )}
    </>
  );
}
