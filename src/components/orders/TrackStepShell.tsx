import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";

/** Soft mint background used behind the verification steps and the loader. */
export function AmbientGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-pale-sage/60"
    >
      <div className="absolute top-1/4 -left-24 h-120 w-120 rounded-full bg-soft-mint/25 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-120 w-120 rounded-full bg-soft-mint/25 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(246,248,245,0.8)_0%,rgba(232,243,239,0.2)_70%,transparent_100%)]" />
    </div>
  );
}

export function BackLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-lg py-1 pr-2 text-sm font-medium text-charcoal transition-colors hover:text-ocean-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint sm:text-base"
    >
      <ArrowLeft className="h-5 w-5" aria-hidden="true" />
      <span>Back</span>
    </Link>
  );
}

export default function TrackStepShell({
  backHref,
  title,
  subtitle,
  children,
}: {
  backHref: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <>
      <AmbientGlow />
      <BackLink href={backHref} />

      <section className="mx-auto mt-8 flex w-full max-w-115 flex-col items-center sm:mt-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-deep-teal text-warm-ivory">
          <Lock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </div>

        <h1 className="mt-7 text-center font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xs text-center text-[15px] leading-snug text-charcoal sm:max-w-sm">
          {subtitle}
        </p>

        <div className="mt-9 w-full">{children}</div>

        <p className="mt-9 flex max-w-sm items-start gap-2.5 text-xs leading-snug text-charcoal/60">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            Your order reference alone does not reveal buyer, payment or
            dispute information.
          </span>
        </p>
      </section>
    </>
  );
}