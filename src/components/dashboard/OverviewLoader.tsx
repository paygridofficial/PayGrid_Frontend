export default function OverviewLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-64 w-full flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div className="relative flex h-11 w-11 items-center justify-center">
        <span
          aria-hidden="true"
          className="h-11 w-11 rounded-full border-4 border-pale-sage border-t-ocean-teal motion-safe:animate-spin"
        />
      </div>

      <p className="mt-4 font-heading text-base font-bold text-deep-teal">
        Loading overview
      </p>
      <p className="mt-1 text-xs text-charcoal/65">
        Fetching your wallet balances, disputes, and recent transactions...
      </p>
    </div>
  );
}
