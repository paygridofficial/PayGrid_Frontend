import { Suspense } from "react";
import PayoutDetailContainer from "@/components/dashboard/payouts/PayoutDetailContainer";

export const metadata = { title: "Payout | Paygrid" };

export default function PayoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <PayoutDetailContent params={params} />
    </Suspense>
  );
}

async function PayoutDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PayoutDetailContainer id={id} />;
}
