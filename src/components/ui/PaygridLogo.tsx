import React from 'react';

interface PaygridLogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

const PaygridLogo: React.FC<PaygridLogoProps> = ({
  className = '',
  variant = 'default',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Top-left */}
        <path
          d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
          className={
            isLight
              ? 'fill-soft-mint stroke-soft-mint'
              : 'fill-deep-teal stroke-deep-teal'
          }
          strokeWidth="1.2"
        />
        {/* Top-right */}
        <path
          d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
          className={
            isLight
              ? 'fill-warm-ivory/15 stroke-pale-sage'
              : 'fill-pale-sage stroke-deep-teal'
          }
          strokeWidth="1.2"
        />
        {/* Bottom-left */}
        <path
          d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
          className={
            isLight
              ? 'fill-warm-ivory/15 stroke-pale-sage'
              : 'fill-pale-sage stroke-deep-teal'
          }
          strokeWidth="1.2"
        />
        {/* Bottom-right */}
        <path
          d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
          className={
            isLight
              ? 'fill-pale-sage stroke-pale-sage'
              : 'fill-soft-mint stroke-soft-mint'
          }
          strokeWidth="1.2"
        />
      </svg>
      <span
        className={`font-heading text-xl font-bold tracking-tight ${
          isLight ? 'text-warm-ivory' : 'text-charcoal'
        }`}
      >
        Paygrid
      </span>
    </div>
  );
};

export default PaygridLogo;