"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetOverviewQuery } from "@/store/api/overviewApi";
import OverviewSkeleton from "@/components/dashboard/OverviewSkeleton";
import OverviewView from "@/components/dashboard/OverviewView";
import type { OverviewData } from "@/types/overview";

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

  // The real vendor's name and KYC status override the API values, and any
  // field the API leaves out falls back to a safe default.
  const merged: OverviewData = {
    ...data,
    businessName: user?.businessName ?? data.businessName ?? "",
    verification: user?.isKycComplete ? "verified" : "unverified",
    pendingPayoutTotal: data.pendingPayoutTotal ?? 0,
    paidOut30d: data.paidOut30d ?? 0,
    awaitingPaymentTotal: data.awaitingPaymentTotal ?? 0,
    toShipCount: data.toShipCount ?? 0,
    openDisputes: data.openDisputes ?? { count: 0 },
    recentOrders: data.recentOrders ?? [],
  };

  return <OverviewView data={merged} />;
}