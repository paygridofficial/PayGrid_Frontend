import { Suspense } from "react";
import FindOrderForm from "@/components/orders/FindOrderForm";
import TrackLoader from "@/components/orders/TrackLoader";

export const metadata = {
  title: "Track your order | Paygrid",
  robots: { index: false },
};

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<TrackLoader />}>
      <FindOrderForm />
    </Suspense>
  );
}