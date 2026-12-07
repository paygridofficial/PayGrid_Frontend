// components/ui/SplashScreen.tsx
"use client";

import React, { useEffect, useState } from "react";

export interface SplashScreenProps {
  duration?: number | null;
  onComplete?: () => void;
  isLight?: boolean;
  className?: string;
}

const COLS = 8;
const ROWS = 6;
const TOTAL_CELLS = COLS * ROWS;

const HIGHLIGHTED_BLOCKS = new Set([
  1, 5, 10, 14, 17, 22, 25, 30, 33, 38, 42, 46,
]);

const SplashScreen = ({
  duration = 2200,
  onComplete,
  isLight = true,
  className = "",
}: SplashScreenProps) => {
  const [mounted, setMounted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setMounted(true);
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (duration === null) return;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, duration);

    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, duration + 750);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Paygrid"
      className={`fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-hidden bg-deep-teal font-sans select-none transition-all duration-700 ease-out motion-reduce:transition-none ${
        isExiting
          ? "pointer-events-none opacity-0"
          : mounted
            ? "scale-100 opacity-100"
            : "scale-[1.03] opacity-0 motion-reduce:scale-100"
      } ${className}`}
    >
      {/* Responsive Ledger Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-6 sm:grid-cols-6 md:grid-cols-8"
      >
        {Array.from({ length: TOTAL_CELLS }, (_, idx) => {
          const row = Math.floor(idx / COLS);
          const col = idx % COLS;

          const dx = (col - (COLS - 1) / 2) * 32;
          const dy = (row - (ROWS - 1) / 2) * 32;
          const distanceFromCenter = Math.hypot(
            col - (COLS - 1) / 2,
            row - (ROWS - 1) / 2,
          );
          const mountDelay = Math.round(distanceFromCenter * 35);
          const exitDelay = Math.round(distanceFromCenter * 32);
          const waveDelay = (row + col) * 65;
          const isHighlighted = HIGHLIGHTED_BLOCKS.has(idx);

          return (
            <div
              key={idx}
              style={{
                transitionDelay: isExiting
                  ? `${exitDelay}ms`
                  : `${mountDelay}ms`,
                transform: isExiting
                  ? `translate3d(${dx}px, ${dy}px, 0) scale(1.25)`
                  : mounted
                    ? "translate3d(0, 0, 0) scale(1)"
                    : "translate3d(0, 0, 0) scale(0.94)",
              }}
              className={`relative border-[0.5px] border-soft-mint/15 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isExiting || !mounted ? "opacity-0" : "opacity-100"
              }`}
            >
              {isHighlighted && (
                <div
                  style={{ animationDelay: `${waveDelay}ms` }}
                  className="absolute inset-0.5 rounded-md bg-linear-to-br from-soft-mint/25 via-ocean-teal/35 to-soft-mint/10 motion-safe:animate-[grid-cell-pulse_3s_ease-in-out_infinite] sm:inset-1"
                />
              )}

              {(idx === 10 || idx === 13 || idx === 34 || idx === 37) && (
                <span className="absolute right-[-2.5px] bottom-[-2.5px] hidden h-1.5 w-1.5 rounded-full bg-soft-mint/65 ring-2 ring-deep-teal sm:block" />
              )}
            </div>
          );
        })}
      </div>

      {/* Responsive Ambient Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(99,184,165,0.28)_0%,rgba(40,111,106,0.18)_55%,transparent_75%)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-88 sm:w-88 md:h-96 md:w-96 ${
          isExiting
            ? "scale-[3.2] opacity-0"
            : mounted
              ? "scale-100 opacity-100"
              : "scale-75 opacity-0 motion-reduce:scale-100"
        }`}
      />

      {/* Center Lockup */}
      <div
        className={`relative z-10 flex items-center justify-center px-4 transition-all duration-700 ease-[cubic-bezier(0.32,0,0.67,1)] motion-reduce:transition-none sm:px-6 ${
          isExiting
            ? "scale-[2.2] opacity-0 sm:scale-[2.8]"
            : mounted
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 scale-95 opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100"
        }`}
      >
        <div className="relative inline-flex items-center gap-3 drop-shadow-[0_16px_36px_rgba(0,0,0,0.32)] motion-safe:animate-[logo-arrive_0.8s_cubic-bezier(0.16,1,0.3,1)_both] sm:gap-5">
          {/* Halo Anchored Around the Logo Mark Across Sizes */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-3.5 -left-3.5 h-21 w-21 rounded-full border border-soft-mint/50 transition-opacity duration-300 sm:-top-4 sm:-left-4 sm:h-24 sm:w-24 md:-top-4.5 md:-left-4.5 md:h-29 md:w-29 ${
              isExiting
                ? "opacity-0"
                : "motion-safe:animate-[logo-halo_2.2s_cubic-bezier(0.16,1,0.3,1)_infinite]"
            }`}
          />

          <svg
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-14 shrink-0 sm:h-16 sm:w-16 md:h-20 md:w-20"
            aria-hidden="true"
          >
            <path
              d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
              className={
                isLight
                  ? "fill-soft-mint stroke-soft-mint motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_60ms_both]"
                  : "fill-deep-teal stroke-deep-teal motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_60ms_both]"
              }
              strokeWidth="1.2"
            />
            <path
              d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
              className={
                isLight
                  ? "fill-warm-ivory/15 stroke-pale-sage motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_120ms_both]"
                  : "fill-pale-sage stroke-deep-teal motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_120ms_both]"
              }
              strokeWidth="1.2"
            />
            <path
              d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
              className={
                isLight
                  ? "fill-warm-ivory/15 stroke-pale-sage motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_180ms_both]"
                  : "fill-pale-sage stroke-deep-teal motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_180ms_both]"
              }
              strokeWidth="1.2"
            />
            <path
              d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
              className={
                isLight
                  ? "fill-pale-sage stroke-pale-sage motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_240ms_both]"
                  : "fill-soft-mint stroke-soft-mint motion-safe:animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_240ms_both]"
              }
              strokeWidth="1.2"
            />
          </svg>

          <span
            className={`font-heading text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl ${
              isLight ? "text-warm-ivory" : "text-charcoal"
            }`}
          >
            Paygrid
          </span>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
