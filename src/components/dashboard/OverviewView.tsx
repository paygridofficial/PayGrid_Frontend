import { Plus } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { OverviewData } from "@/types/overview";
import AttentionList from "./AttentionList";
import FirstRequestCard from "./FirstRequestCard";
import RecentOrders from "./RecentOrders";
import StatCard from "./StatCard";
import VerificationBanner from "./VerificationBanner";

function isNewVendor(data: OverviewData): boolean {
  return (
    data.recentOrders.length === 0 &&
    data.pendingPayoutTotal === 0 &&
    data.paidOut30d === 0 &&
    data.awaitingPaymentTotal === 0
  );
}

/**
 * Presentational overview view.
 * Flow priority: immediate actions -> money & settlement state -> order history.
 */
export default function OverviewView({ data }: { data: OverviewData }) {
  const brandNew = isNewVendor(data);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <header className="flex flex-col gap-4 border-b border-deep-teal/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
            Overview
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Welcome back,{" "}
            <span className="font-semibold text-deep-teal">
              {data.businessName}
            </span>
            .
          </p>
        </div>

        <ButtonLink
          href="/dashboard/payment-requests/new"
          className="w-full justify-center sm:w-auto"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
          <span>Create payment request</span>
        </ButtonLink>
      </header>

      {/* Verification Status Banner */}
      {data.verification !== "verified" ? (
        <VerificationBanner state={data.verification} />
      ) : null}

      {/* Brand-new Vendor Onboarding vs. Active Merchant Workspace */}
      {brandNew ? (
        <FirstRequestCard />
      ) : (
        <div className="space-y-8">
          <AttentionList data={data} />

          {/* Settlement & Liquidity Metrics */}
          <section aria-labelledby="money-title" className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="money-title"
                className="font-heading text-base font-semibold tracking-tight text-deep-teal"
              >
                Settlement &amp; balances
              </h2>
              <span className="font-mono text-[11px] tracking-wider text-charcoal/45 uppercase">
                NGN · Live
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <StatCard
                id="stat-pending"
                label="Pending payout"
                value={formatNaira(data.pendingPayoutTotal)}
                caption="Paid by your buyers. Released after delivery is confirmed."
                footer={
                  data.nextPayout ? (
                    <div className="flex items-center justify-between gap-2">
                      <span>Next payout</span>
                      <span className="font-mono text-xs font-bold tabular-nums">
                        {formatNaira(data.nextPayout.amount)} ·{" "}
                        {formatShortDate(data.nextPayout.date)}
                      </span>
                    </div>
                  ) : undefined
                }
                emphasis
              />
              <StatCard
                id="stat-paid-out"
                label="Paid out, last 30 days"
                value={formatNaira(data.paidOut30d)}
                caption="Sent to your bank account."
              />
              <StatCard
                id="stat-awaiting"
                label="Awaiting payment"
                value={formatNaira(data.awaitingPaymentTotal)}
                caption="Payment requests your buyers haven't paid yet."
              />
            </div>
          </section>

          <RecentOrders orders={data.recentOrders} />
        </div>
      )}
    </div>
  );
}
