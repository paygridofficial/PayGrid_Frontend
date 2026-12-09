import { Suspense } from "react";
import TrackLoader from "@/components/orders/TrackLoader";
import VerifyEmailForm from "@/components/orders/VerifyEmailForm";

export const metadata = {
  title: "Verify it's you | Paygrid",
  robots: { index: false },
};

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<TrackLoader />}>
      <VerifyEmailForm />
    </Suspense>
  );
}