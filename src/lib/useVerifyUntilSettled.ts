import { useEffect } from "react";
import { useVerifyPayoutMutation } from "@/store/api/payoutsApi";

const CHECK_EVERY_MS = 4000;
const MAX_CHECKS = 10; // about 40 seconds, then the vendor can check by hand

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// Asks the backend (which asks Kora) about a pending payout until it settles.
// The result reaches the screen through the payout caches, so this hook keeps
// no state of its own. It stops when `enabled` turns false or the page unmounts.
export function useVerifyUntilSettled(reference: string, enabled: boolean) {
  const [verify] = useVerifyPayoutMutation();

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    async function run() {
      for (let i = 0; i < MAX_CHECKS; i++) {
        if (cancelled) return;
        try {
          const payout = await verify(reference).unwrap();
          if (payout.status !== "pending") return;
        } catch {}
        await sleep(CHECK_EVERY_MS);
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [verify, reference, enabled]);
}
