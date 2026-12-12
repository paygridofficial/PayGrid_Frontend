import OpenCreateRequestButton from "@/components/dashboard/OpenCreateRequestButton";
import PaymentRequestsContainer from "@/components/dashboard/PaymentRequestsContainer";

export const metadata = { title: "Payment requests | Paygrid" };

export default function PaymentRequestsPage() {
  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-charcoal">
            Payment requests
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Create a link, send it to your buyer, and track what happens next.
          </p>
        </div>
        <OpenCreateRequestButton />
      </div>

      <PaymentRequestsContainer />
    </div>
  );
}
