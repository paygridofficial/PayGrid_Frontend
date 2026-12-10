import { Suspense } from "react";
import { notFound } from "next/navigation";
import DisputeForm from "@/components/orders/DisputeForm";
import TrackLoader from "@/components/orders/TrackLoader";
import { getValidReference } from "@/lib/orderTracking";

export const metadata = {
  title: "Raise a dispute | Paygrid",
  robots: { index: false },
};

export default function DisputePage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense fallback={<TrackLoader />}>
      <DisputeContent params={params} />
    </Suspense>
  );
}

async function DisputeContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  const valid = getValidReference(decodeURIComponent(reference));
  if (!valid) notFound();
  return <DisputeForm trackingId={valid} />;
}