import { Suspense } from "react";
import PaymentStatusContainer from "@/components/pay/PaymentStatusContainer";
import PaySkeleton from "@/components/pay/PaySkeleton";

export const metadata = { title: "Confirming your payment | Paygrid" };

type SearchParams = Promise<{ reference?: string | string[] }>;

export default function PaymentStatusPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<PaySkeleton />}>
      <PaymentStatusContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PaymentStatusContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { reference } = await searchParams;
  const value = Array.isArray(reference) ? reference[0] : reference;
  // Only well-formed references are used.
  const safe = value && /^[\w-]{4,64}$/.test(value) ? value : null;
  return <PaymentStatusContainer reference={safe} />;
}
