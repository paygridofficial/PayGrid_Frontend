import type { OverviewData } from "@/types/overview";

export type OverviewScenario = "verified" | "unverified" | "pending" | "new";

/** Flip this to preview the other states while building. */
const ACTIVE_SCENARIO: OverviewScenario = "verified";

const busyVendor: OverviewData = {
  businessName: "Dera's Shoes",
  verification: "verified",
  pendingPayoutTotal: 142500,
  paidOut30d: 386000,
  awaitingPaymentTotal: 65000,
  nextPayout: { amount: 12000, date: "2026-12-07T12:00:00+01:00" },
  toShipCount: 3,
  openDisputes: { count: 1, respondBy: "2026-12-06T17:00:00+01:00" },
  recentOrders: [
    {
      id: "ord_1005",
      buyerName: "Moses Eze",
      item: "Leather sandals (size 42)",
      amount: 28500,
      status: "paid",
    },
    {
      id: "ord_1004",
      buyerName: "Amaka Obi",
      item: "Ankara tote bag",
      amount: 18000,
      status: "shipped",
      payoutDate: "2026-12-08T12:00:00+01:00",
    },
    {
      id: "ord_1003",
      buyerName: "Tunde Bello",
      item: "Phone case, 3 pieces",
      amount: 12000,
      status: "shipped",
      payoutDate: "2026-12-07T12:00:00+01:00",
    },
    {
      id: "ord_1002",
      buyerName: "Chioma Nwosu",
      item: "Shea butter set",
      amount: 9500,
      status: "disputed",
    },
    {
      id: "ord_1001",
      buyerName: "Ibrahim Sani",
      item: "Wig, 14 inch",
      amount: 45000,
      status: "released",
      payoutDate: "2026-12-03T12:00:00+01:00",
    },
  ],
};

const SCENARIOS: Record<OverviewScenario, OverviewData> = {
  verified: busyVendor,
  unverified: { ...busyVendor, verification: "unverified" },
  pending: { ...busyVendor, verification: "pending" },
  new: {
    businessName: "Dera's Shoes",
    verification: "unverified",
    pendingPayoutTotal: 0,
    paidOut30d: 0,
    awaitingPaymentTotal: 0,
    toShipCount: 0,
    openDisputes: { count: 0 },
    recentOrders: [],
  },
};

/** Replace the body with a real request when the backend is ready. */
export async function getOverview(
  scenario: OverviewScenario = ACTIVE_SCENARIO,
): Promise<OverviewData> {
  return SCENARIOS[scenario];
}
