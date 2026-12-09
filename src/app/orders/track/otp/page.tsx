import { Suspense } from "react";
import OtpForm from "@/components/orders/OtpForm";
import TrackLoader from "@/components/orders/TrackLoader";

export const metadata = {
  title: "Enter verification code | Paygrid",
  robots: { index: false },
};

export default function TrackOtpPage() {
  return (
    <Suspense fallback={<TrackLoader />}>
      <OtpForm />
    </Suspense>
  );
}