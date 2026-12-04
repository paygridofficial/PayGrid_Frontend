import React from "react";

export interface TrustBadgeProps {
  label: string;
  icon?: React.ReactNode;
  className?: string;
}

const DefaultShieldIcon = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-4 text-deep-teal"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l7.5 3.25v5.75c0 4.65-3.2 8.85-7.5 10-4.3-1.15-7.5-5.35-7.5-10V6.25L12 3z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.25 12.25l1.85 1.85 3.65-3.85"
    />
  </svg>
);

const TrustBadge = ({
  label,
  icon,
  className = "",
}: TrustBadgeProps) => {
  return (
    <div
      className={`relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-background via-pale-sage/65 to-background px-5 py-2 text-sm font-medium text-deep-teal ${className}`}
    >
      {/* Left curved arc bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 rounded-l-2xl border-l-[3.5px] border-deep-teal"
      />
      {/* Right curved arc bracket */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-3 rounded-r-2xl border-r-[3.5px] border-deep-teal"
      />

      <span className="shrink-0">{icon ?? <DefaultShieldIcon />}</span>
      <span className="tracking-tight">{label}</span>
    </div>
  );
};

export default TrustBadge;