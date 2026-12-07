import StatusBadge from "@/components/ui/StatusBadge";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { PaymentRequest } from "@/types/paymentRequest";
import OpenCreateRequestButton from "./OpenCreateRequestButton";
import CopyLinkButton from "./CopyLinkButton";
import { Link2 } from "lucide-react";

export default function PaymentRequestsView({
  items,
}: {
  items: PaymentRequest[];
}) {
  if (items.length === 0) {
    return (
      <div className="w-full h-full rounded-2xl border border-dashed border-soft-mint/70 bg-warm-ivory px-6 py-12 text-center">
        <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-deep-teal text-soft-mint">
          <Link2 aria-hidden="true" className="h-5 w-5" />
        </div>

        <h2 className="font-heading text-lg font-bold text-deep-teal">
          No payment requests yet
        </h2>

        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          Create your first one to get a link you can send to a buyer on
          WhatsApp.
        </p>

        <div className="mt-5 flex justify-center">
          <OpenCreateRequestButton
            label="Create payment request"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Phones: one card per request */}
      <ul className="space-y-3 md:hidden">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-xl border border-soft-mint/40 bg-white p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold text-charcoal">{item.name}</p>
              <StatusBadge status={item.status} />
            </div>
            <p className="mt-1 text-sm text-charcoal/70">
              {item.quantity} × {formatNaira(item.unit_price)} ·{" "}
              <span className="font-semibold text-charcoal">
                {formatNaira(item.quantity * item.unit_price)}
              </span>
            </p>
            <p className="mt-1 text-xs text-charcoal/60">
              {formatShortDate(item.createdAt)}
            </p>
            <div className="mt-3">
              <CopyLinkButton reference={item.reference} itemName={item.name} />
            </div>
          </li>
        ))}
      </ul>

      {/* Tablet and desktop: table */}
      <div className="hidden overflow-x-auto rounded-xl border border-soft-mint/40 bg-white md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Your payment requests</caption>
          <thead className="bg-pale-sage/60 text-xs text-charcoal/70">
            <tr>
              <th scope="col" className="px-4 py-3">
                Item
              </th>
              <th scope="col" className="px-4 py-3">
                Total
              </th>
              <th scope="col" className="px-4 py-3">
                Status
              </th>
              <th scope="col" className="px-4 py-3">
                Created
              </th>
              <th scope="col" className="px-4 py-3">
                <span className="sr-only">Share</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-soft-mint/30">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-charcoal">{item.name}</p>
                  <p className="text-xs text-charcoal/60">
                    {item.quantity} × {formatNaira(item.unit_price)}
                  </p>
                </td>
                <td className="px-4 py-3 font-semibold tabular-nums text-charcoal">
                  {formatNaira(item.quantity * item.unit_price)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-4 py-3 text-charcoal/70">
                  {formatShortDate(item.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <CopyLinkButton
                    reference={item.reference}
                    itemName={item.name}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
