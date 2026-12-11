import { Suspense } from "react";
import { notFound } from "next/navigation";
import ConfirmDeliveryForm from "@/components/orders/ConfirmDeliveryForm";
import TrackLoader from "@/components/orders/TrackLoader";
import { getValidReference } from "@/lib/orderTracking";

export const metadata = {
  title: "Confirm delivery | Paygrid",
  robots: { index: false },
};

export default function ConfirmDeliveryPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense fallback={<TrackLoader />}>
      <ConfirmDeliveryContent params={params} />
    </Suspense>
  );
}

async function ConfirmDeliveryContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const valid = getValidReference(decodeURIComponent(reference));
  if (!valid) notFound();
  return <ConfirmDeliveryForm trackingId={valid} />;
}