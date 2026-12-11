"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks/useSelector";
import { ADMIN_HOME, isAdminRole } from "@/lib/roles";

const TICK_ANGLES = [0, 90, 180, 270];

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const status = useAppSelector((state) => state.session.status);
  const user = useAppSelector((state) => state.session.user);
  const isAdmin = isAdminRole(user?.role);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/auth/login");
    // Admins have their own workspace, so they never stay in the vendor dashboard
    else if (status === "authenticated" && isAdmin) router.replace(ADMIN_HOME);
  }, [status, isAdmin, router]);

  const isAuthenticated = status === "authenticated" && !isAdmin;

  return (
    <>
      {/* Children always render, so Next.js can validate every dashboard page */}
      <div inert={!isAuthenticated}>{children}</div>

      {!isAuthenticated && (
      <div
        role="status"
        aria-live="polite"
        aria-label="Authenticating Paygrid session"
        className="fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-warm-ivory px-6 text-charcoal select-none"
      >
        {/* Precision cross-axis hairlines and calibrated rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {/* Horizontal axis */}
          <div className="h-px w-full max-w-2xl bg-linear-to-r from-transparent via-ocean-teal/22 to-transparent" />
          {/* Vertical axis */}
          <div className="absolute h-full max-h-96 w-px bg-linear-to-b from-transparent via-ocean-teal/22 to-transparent" />

          {/* Outer mint halo ring */}
          <div className="absolute h-64 w-64 rounded-full border border-soft-mint/30 bg-pale-sage/20" />

          {/* Rotating inner calibration ring with cardinal ticks */}
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-dashed border-ocean-teal/28 animate-[spin_20s_linear_infinite]">
            {TICK_ANGLES.map((angle) => (
              <span
                key={angle}
                style={{ transform: `rotate(${angle}deg) translateY(-88px)` }}
                className="absolute h-2 w-0.5 bg-ocean-teal/45"
              />
            ))}
          </div>
        </div>

        {/* Centerpiece */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Open, unboxed four-quadrant Paygrid mark */}
          <div className="relative flex items-center justify-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-24 w-24 rounded-full bg-soft-mint/25 blur-xl animate-pulse"
            />

            <svg
              width="60"
              height="60"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative h-15 w-15 drop-shadow-[0_12px_24px_rgba(23,76,79,0.16)]"
              aria-hidden="true"
            >
              {/* Top-left */}
              <path
                d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
                className="fill-deep-teal stroke-deep-teal animate-[quadrant-pulse_1.6s_ease-in-out_0ms_infinite]"
                strokeWidth="1.2"
              />
              {/* Top-right */}
              <path
                d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
                className="fill-soft-mint stroke-deep-teal animate-[quadrant-pulse_1.6s_ease-in-out_350ms_infinite]"
                strokeWidth="1.2"
              />
              {/* Bottom-right */}
              <path
                d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
                className="fill-ocean-teal stroke-deep-teal animate-[quadrant-pulse_1.6s_ease-in-out_700ms_infinite]"
                strokeWidth="1.2"
              />
              {/* Bottom-left */}
              <path
                d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
                className="fill-pale-sage stroke-deep-teal animate-[quadrant-pulse_1.6s_ease-in-out_1050ms_infinite]"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Wordmark */}
          <span className="mt-4 font-heading text-2xl font-bold tracking-tight text-deep-teal">
            Pay<span className="text-ocean-teal">grid</span>
          </span>

          {/* Status readout */}
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-ocean-teal/15 bg-pale-sage/45 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-teal/85">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-soft-mint opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ocean-teal" />
            </span>
            <span>Verifying Access</span>
          </div>
        </div>
      </div>
      )}
    </>
  );
}