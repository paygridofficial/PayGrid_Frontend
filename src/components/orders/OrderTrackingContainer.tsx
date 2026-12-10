"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import OrderTrackingView from "./OrderTrackingView";
import TrackLoader from "./TrackLoader";
import {
  parseTrackedOrder,
  trackStepUrl,
  trackedOrderKey,
} from "@/lib/orderTracking";
import { useHydrated } from "@/lib/useHydrated";
import { useSessionStorageValue } from "@/lib/useSessionStorageValue";

export default function OrderTrackingContainer({
  reference,
}: {
  reference: string;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const raw = useSessionStorageValue(trackedOrderKey(reference));
  const order = useMemo(() => parseTrackedOrder(raw), [raw]);

  // The code is single-use, so the order cannot be fetched again.
  // No saved order in this tab means the buyer starts again for a new code.
  useEffect(() => {
    if (hydrated && !order) router.replace(trackStepUrl("", reference));
  }, [hydrated, order, reference, router]);

  if (!hydrated || !order) return <TrackLoader />;

  return <OrderTrackingView order={order} trackingId={reference} />;
}