import { Suspense } from "react";
import DisputeDetailContainer from "@/components/dashboard/disputes/DisputeDetailContainer";

export const metadata = { title: "Dispute | Paygrid" };

// The Suspense boundary keeps this working whether or not Cache Components is on.
export default function DisputeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <DisputeDetailContent params={params} />
    </Suspense>
  );
}

async function DisputeDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DisputeDetailContainer id={id} />;
}
