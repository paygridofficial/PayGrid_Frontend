"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetOverviewQuery } from "@/store/api/overviewApi";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import OverviewView from "@/components/dashboard/OverviewView";

export default function OverviewContainer() {
  const user = useAppSelector((state) => state.session.user);
  const status = useAppSelector((state) => state.session.status);

  const { data, isLoading, isError } = useGetOverviewQuery(undefined, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <p role="alert">
        We couldn&apos;t load your overview. Please refresh the page.
      </p>
    );
  }

  if (isLoading || !data) return <OverviewSkeleton />;

  // The real vendor's name and KYC status override the sample values.
  const merged = {
    ...data,
    businessName: user?.businessName ?? data.businessName,
    verification: user?.isKycComplete
      ? ("verified" as const)
      : ("unverified" as const),
  };

  return (
    <>
      {/* <p className="mb-4 text-xs font-medium text-charcoal/70">
        Sample data. Live figures will appear once payments are connected.
      </p> */}
      <OverviewView data={merged} />
    </>
  );
}
