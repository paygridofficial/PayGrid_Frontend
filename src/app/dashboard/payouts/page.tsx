import PayoutsContainer from "@/components/dashboard/payouts/PayoutsContainer";

export const metadata = { title: "Payouts | Paygrid" };

export default function PayoutsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-charcoal">
          Payouts
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Withdraw your earnings to your verified bank account and follow each
          payout.
        </p>
      </div>
      <PayoutsContainer />
    </div>
  );
}
