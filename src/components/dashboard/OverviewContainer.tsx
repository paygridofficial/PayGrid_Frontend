"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetOverviewQuery } from "@/store/api/overviewApi";
import OverviewSkeleton from "@/components/dashboard/OverviewLoader";
import OverviewView from "@/components/dashboard/OverviewView";
import type { OverviewData } from "@/types/overview";

export default function OverviewContainer() {
  const status = useAppSelector((state) => state.session.status);

  const { data, isLoading, isError } = useGetOverviewQuery(undefined, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <p role="alert">
        We couldn't load your overview. Please refresh the page.
      </p>
    );
  }

  if (isLoading || !data) return <OverviewSkeleton />;

  const overview = data.overview;

  const merged = {
    wallet: overview.wallet,
    dispute: overview.dispute,
    transaction: overview.transaction,
  };

  return <OverviewView data={merged} />;
}
