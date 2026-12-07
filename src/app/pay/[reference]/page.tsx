import PayPageContainer from "@/components/pay/PayPageContainer";
import PaySkeleton from "@/components/pay/PaySkeleton";
import { Suspense } from "react";

export const metadata = { title: "Complete your payment | Paygrid" };

// The Suspense boundary keeps this working whether or not Cache Components is on.
export default function PayPage({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  return (
    <Suspense fallback={<PaySkeleton />}>
      <PayPageContent params={params} />
    </Suspense>
  );
}

async function PayPageContent({
  params,
}: {
  params: Promise<{ reference: string }>;
}) {
  const { reference } = await params;
  return <PayPageContainer reference={reference} />;
}
