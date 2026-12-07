import type { PaymentRequest } from "@/types/paymentRequest";

// TEMPORARY sample data, one row per stage. Delete when the backend list endpoint exists.
export const mockPaymentRequests: PaymentRequest[] = [
  {
    id: "pr_1",
    reference: "PR-1001",
    name: "Nike Air Max, size 42",
    item: {
      quantity: 1,
      unit_price: 45000,
    },
    transactionStatus: "awaiting_payment",
    createdAt: "2026-12-05T09:30:00+01:00",
  },
  {
    id: "pr_2",
    reference: "PR-1002",
    name: "Ankara tote bag",
    item: {
      quantity: 2,
      unit_price: 12500,
    },
    transactionStatus: "paid",
    createdAt: "2026-12-04T16:10:00+01:00",
  },
  {
    id: "pr_3",
    reference: "PR-1003",
    name: "Wig, 18 inch",
    item: {
      quantity: 1,
      unit_price: 85000,
    },
    transactionStatus: "shipped",
    createdAt: "2026-12-03T11:00:00+01:00",
  },
  {
    id: "pr_4",
    reference: "PR-1004",
    name: "Phone case",
    item: {
      quantity: 3,
      unit_price: 3500,
    },
    transactionStatus: "released",
    createdAt: "2026-11-30T14:45:00+01:00",
  },
];
item: {
}
