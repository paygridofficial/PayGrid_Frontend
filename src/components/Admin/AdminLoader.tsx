export default function AdminLoader({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-64 w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      <span
        aria-hidden="true"
        className="h-11 w-11 rounded-full border-4 border-pale-sage border-t-ocean-teal motion-safe:animate-spin"
      />
      <p className="mt-4 font-heading text-base font-bold text-deep-teal">
        {title}
      </p>
      {hint ? <p className="mt-1 text-xs text-charcoal/65">{hint}</p> : null}
    </div>
  );
}
