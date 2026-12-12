import OpenCreateRequestButton from "@/components/dashboard/OpenCreateRequestButton";
import OrdersContainer from "@/components/dashboard/orders/OrdersContainer";

export const metadata = {
  title: "Orders | PayGrid",
};

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 bg-warm-ivory sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
            Orders
          </h1>

          <p className="mt-1 text-sm text-charcoal/70">
            Create orders, share payment requests with customers, and track
            their payment status.
          </p>
        </div>

        <OpenCreateRequestButton className="w-full sm:w-auto" />
      </header>

      <OrdersContainer />
    </div>
  );
}
