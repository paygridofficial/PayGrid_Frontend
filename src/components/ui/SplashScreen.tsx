// components/ui/SplashScreen.tsx
"use client";

import React, { useEffect, useState } from "react";

export interface SplashScreenProps {
  /** Hold duration in ms before starting the outward grid transition. Pass null to stay open. */
  duration?: number | null;
  /** Called once the transition completes and navigation should occur */
  onComplete?: () => void;
  /** Use light colors tailored for dark backgrounds */
  isLight?: boolean;
  /** Optional class names on the outer wrapper */
  className?: string;
}

const COLS = 8;
const ROWS = 6;
const TOTAL_CELLS = COLS * ROWS;

// Highlighted ledger blocks along rows/columns for subtle grid rhythm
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
      className={`fixed inset-0 z-50 flex min-h-dvh items-center justify-center overflow-hidden bg-deep-teal font-sans select-none transition-all duration-700 ease-out ${
        isExiting
          ? "pointer-events-none opacity-0"
          : mounted
            ? "scale-100 opacity-100"
            : "scale-[1.03] opacity-0"
      } ${className}`}
    >
      {/* Outward-Expanding Ledger Grid Matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-8 grid-rows-6"
      >
        {Array.from({ length: TOTAL_CELLS }, (_, idx) => {
          const row = Math.floor(idx / COLS);
          const col = idx % COLS;

          const dx = (col - (COLS - 1) / 2) * 38;
          const dy = (row - (ROWS - 1) / 2) * 38;
          const distanceFromCenter = Math.hypot(
            col - (COLS - 1) / 2,
            row - (ROWS - 1) / 2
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
                  ? `translate3d(${dx}px, ${dy}px, 0) scale(1.35)`
                  : mounted
                    ? "translate3d(0, 0, 0) scale(1)"
                    : "translate3d(0, 0, 0) scale(0.92)",
              }}
              className={`relative border-[0.5px] border-soft-mint/15 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExiting || !mounted ? "opacity-0" : "opacity-100"
              }`}
            >
              {isHighlighted && (
                <div
                  style={{ animationDelay: `${waveDelay}ms` }}
                  className="absolute inset-1 rounded-md bg-linear-to-br from-soft-mint/25 via-ocean-teal/35 to-soft-mint/10 animate-[grid-cell-pulse_3s_ease-in-out_infinite]"
                />
              )}

              {(idx === 10 || idx === 13 || idx === 34 || idx === 37) && (
                <span className="absolute bottom-[-2.5px] right-[-2.5px] h-1.5 w-1.5 rounded-full bg-soft-mint/65 ring-2 ring-deep-teal" />
              )}
            </div>
          );
        })}
      </div>

      {/* Expanding brand glow behind the brand lockup */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(99,184,165,0.28)_0%,rgba(40,111,106,0.18)_55%,transparent_75%)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting
            ? "scale-[3.8] opacity-0"
            : mounted
              ? "scale-100 opacity-100"
              : "scale-75 opacity-0"
        }`}
      />

      {/* Open, Unboxed Four-Quadrant Paygrid Lockup Expanding Outward into /home */}
      <div
        className={`relative z-10 flex items-center justify-center px-6 transition-all duration-700 ease-[cubic-bezier(0.32,0,0.67,1)] ${
          isExiting
            ? "scale-[2.8] opacity-0"
            : mounted
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* Expanding ring pulse behind the mark */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-2 h-36 w-36 rounded-full border border-soft-mint/50 transition-opacity duration-300 sm:h-32 sm:w-32 ${
            isExiting
              ? "opacity-0"
              : "animate-[logo-halo_2.2s_cubic-bezier(0.16,1,0.3,1)_infinite]"
          }`}
        />

        <div className="inline-flex items-center gap-4 drop-shadow-[0_16px_36px_rgba(0,0,0,0.32)] sm:gap-5 animate-[logo-arrive_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-20 w-20 shrink-0 sm:h-16 sm:w-16 md:h-20 md:w-20"
            aria-hidden="true"
          >
            {/* Top-left */}
            <path
              d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
              className={
                isLight
                  ? "fill-soft-mint stroke-soft-mint animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_60ms_both]"
                  : "fill-deep-teal stroke-deep-teal animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_60ms_both]"
              }
              strokeWidth="1.2"
            />
            {/* Top-right */}
            <path
              d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
              className={
                isLight
                  ? "fill-warm-ivory/15 stroke-pale-sage animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_120ms_both]"
                  : "fill-pale-sage stroke-deep-teal animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_120ms_both]"
              }
              strokeWidth="1.2"
            />
            {/* Bottom-left */}
            <path
              d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
              className={
                isLight
                  ? "fill-warm-ivory/15 stroke-pale-sage animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_180ms_both]"
                  : "fill-pale-sage stroke-deep-teal animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_180ms_both]"
              }
              strokeWidth="1.2"
            />
            {/* Bottom-right */}
            <path
              d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
              className={
                isLight
                  ? "fill-pale-sage stroke-pale-sage animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_240ms_both]"
                  : "fill-soft-mint stroke-soft-mint animate-[quadrant-in_0.65s_cubic-bezier(0.16,1,0.3,1)_240ms_both]"
              }
              strokeWidth="1.2"
            />
          </svg>
          <span
            className={`font-heading text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl ${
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