import OpenCreateRequestButton from "./OpenCreateRequestButton";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { OverviewData } from "@/types/overview";
import FirstRequestCard from "./FirstRequestCard";
import StatCard from "./StatCard";
import VerificationBanner from "./VerificationBanner";
import { ShieldCheck } from "lucide-react";

function isNewVendor(data: OverviewData): boolean {
  return (
    data.transaction.total === 0 &&
    data.wallet.balance === 0 &&
    data.wallet.pendingBalance === 0
  );
}

function formatStatus(status: string) {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function OverviewView({ data }: { data: OverviewData }) {
  const brandNew = isNewVendor(data);

  const verification = data.wallet.kycStatus ? "verified" : "unverified";

  const disputes = data.dispute.items;

  const transactions = data.transaction.items;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <header className="flex flex-col gap-4 border-b border-deep-teal/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
            Overview
          </h1>

          <p className="mt-1 text-sm text-charcoal/70">
            Welcome back! Here's what's happening with your business.
          </p>
        </div>

        <OpenCreateRequestButton
          label="Create payment request"
          className="w-full sm:w-auto"
        />
      </header>

      {/* Verification Banner */}
      {verification !== "verified" && (
        <VerificationBanner state={verification} />
      )}

      {/* New Vendor Onboarding */}
      {brandNew ? (
        <FirstRequestCard />
      ) : (
        <div className="space-y-8">
          {/* Wallet Overview */}
          <section aria-labelledby="money-title" className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="money-title"
                className="font-heading text-base font-semibold tracking-tight text-deep-teal"
              >
                Wallet overview
              </h2>

              <span className="font-mono text-[11px] tracking-wider text-charcoal/45 uppercase">
                {data.wallet.currency} · Live
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                id="stat-balance"
                label="Available balance"
                value={formatNaira(data.wallet.balance)}
                caption="Funds currently available in your wallet."
                emphasis
              />

              <StatCard
                id="stat-pending"
                label="Pending balance"
                value={formatNaira(data.wallet.pendingBalance)}
                caption="Funds awaiting settlement or release."
              />

              <StatCard
                id="stat-transactions"
                label="Total transactions"
                value={data.transaction.total.toLocaleString()}
                caption="All recorded transactions."
              />

              <StatCard
                id="stat-disputes"
                label="Open disputes"
                value={data.dispute.total.toLocaleString()}
                caption="Transactions requiring dispute resolution."
              />
            </div>
          </section>

          {/* Recent Disputes */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-base font-semibold text-deep-teal">
                  Disputes requiring attention
                </h2>

                <p className="text-sm text-charcoal/60">
                  Keep track of disputes that need your response.
                </p>
              </div>

              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                {data.dispute.total} Open
              </span>
            </div>

            {disputes.length > 0 ? (
              <div className="divide-y divide-deep-teal/10 rounded-xl border border-deep-teal/10">
                {disputes.map((dispute) => (
                  <div
                    key={dispute._id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-deep-teal">
                        {dispute.reference}
                      </p>

                      <p className="text-sm text-charcoal/65">
                        {formatStatus(dispute.reason)}
                      </p>

                      {dispute.respondBy && (
                        <p className="text-xs text-charcoal/50">
                          Respond by: {formatShortDate(dispute.respondBy)}
                        </p>
                      )}
                    </div>

                    <span className="w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      {formatStatus(dispute.status)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl shadow-xs bg-white p-10 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-soft-mint/65 bg-pale-sage/65 text-ocean-teal">
                  <ShieldCheck className="h-4 w-4" />
                </div>

                <p className="mt-2.5 text-sm font-medium text-deep-teal">
                  No disputes to attend to.
                </p>
                <p className="mt-1 text-xs text-charcoal/60">
                  You&apos;re all caught up!
                </p>
              </div>
            )}
          </section>

          {/* Recent Transactions */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-base font-semibold text-deep-teal">
                  Recent transactions
                </h2>

                <p className="text-sm text-charcoal/60">
                  A summary of your latest payment activities.
                </p>
              </div>

              <span className="text-xs font-semibold text-charcoal/50">
                {data.transaction.total} Total
              </span>
            </div>

            {transactions.length > 0 ? (
              <div className="overflow-x-auto rounded-xl border border-deep-teal/10">
                <table className="w-full min-w-150 text-left">
                  <thead className="bg-deep-teal/3">
                    <tr className="text-xs text-charcoal/60">
                      <th className="px-4 py-3 font-semibold">Customer</th>
                      <th className="px-4 py-3 font-semibold">Reference</th>
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 font-semibold">Amount</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-deep-teal/10">
                    {transactions.map((transaction) => (
                      <tr key={transaction._id} className="text-sm">
                        <td className="px-4 py-4">
                          <p className="font-semibold text-deep-teal">
                            {transaction.client_name}
                          </p>
                          <p className="text-xs text-charcoal/50">
                            {transaction.client_email}
                          </p>
                        </td>

                        <td className="px-4 py-4 font-mono text-xs text-charcoal/70">
                          {transaction.reference}
                        </td>

                        <td className="px-4 py-4 text-charcoal/70">
                          {formatShortDate(transaction.createdAt)}
                        </td>

                        <td className="px-4 py-4 font-semibold text-deep-teal">
                          {formatNaira(transaction.amount)}
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              transaction.status === "successful"
                                ? "bg-green-50 text-green-700"
                                : transaction.status === "pending"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-red-50 text-red-700"
                            }`}
                          >
                            {formatStatus(transaction.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-xl border border-deep-teal/10 p-6 text-center">
                <p className="text-sm font-medium text-deep-teal">
                  No transactions yet.
                </p>
                <p className="mt-1 text-xs text-charcoal/60">
                  Your transactions will appear here when customers make
                  payments.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
