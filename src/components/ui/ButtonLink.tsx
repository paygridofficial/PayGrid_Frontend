import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "bg-deep-teal text-warm-ivory hover:bg-ocean-teal",
  secondary: "border border-deep-teal/30 bg-white text-deep-teal hover:bg-pale-sage",
};

/**
 * A link that looks like a button. Swap for your own Button once it can render
 * as a link. Focus ring uses ocean-teal (5.5:1 on ivory), not soft-mint (2.2:1).
 */
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal ${VARIANT_CLASS[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
