import { Suspense } from "react";
import { getOverview } from "@/mocks/overview";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import OverviewView from "@/components/dashboard/OverviewView";

export const metadata = { title: "Overview | Paygrid" };

// Deliberately free of request-time APIs (no searchParams, cookies, headers), so it
// works whether or not Cache Components is enabled. When real, per-vendor data
// arrives, keep the data read inside this Suspense boundary.
export default function DashboardOverviewPage() {
  return (
    <Suspense fallback={<OverviewSkeleton />}>
      <OverviewContent />
    </Suspense>
  );
}

async function OverviewContent() {
  const data = await getOverview();
  return <OverviewView data={data} />;
}
