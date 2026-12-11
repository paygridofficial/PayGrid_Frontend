import OrdersContainer from "@/components/dashboard/orders/OrdersContainer";

export const metadata = { title: "Orders | Paygrid" };

export default function OrdersPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-charcoal">
          Orders
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Paid orders from your payment links. Ship them, and send your buyer
          the tracking link.
        </p>
      </div>
      <OrdersContainer />
    </div>
  );
}
