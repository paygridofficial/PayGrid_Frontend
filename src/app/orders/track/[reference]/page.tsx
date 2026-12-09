import { Suspense } from "react";
import { notFound } from "next/navigation";
import OrderTrackingContainer from "@/components/orders/OrderTrackingContainer";
import TrackLoader from "@/components/orders/TrackLoader";
import { getValidReference } from "@/lib/orderTracking";

export const metadata = {
  title: "Order tracking | Paygrid",
  robots: { index: false },
};

export default function OrderTrackingPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense fallback={<TrackLoader />}>
      <OrderTrackingContent params={params} />
    </Suspense>
  );
}

async function OrderTrackingContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const valid = getValidReference(decodeURIComponent(reference));
  if (!valid) notFound();
  return <OrderTrackingContainer reference={valid} />;
}