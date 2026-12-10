import { AmbientGlow } from "./TrackStepShell";

export default function TrackLoader() {
  return (
    <>
      <AmbientGlow />
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[70vh] items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="h-28 w-28 rounded-full border-[9px] border-ocean-teal border-b-soft-mint motion-safe:animate-spin"
        />
        <span className="sr-only">Loading order details</span>
      </div>
    </>
  );
}