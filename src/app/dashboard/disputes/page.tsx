import DisputesContainer from "@/components/dashboard/disputes/DisputesContainer";

export const metadata = { title: "Disputes | Paygrid" };

export default function DisputesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-charcoal">
          Disputes
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          When a buyer reports a problem, you reply here. PayGrid reviews both
          sides and makes the final decision.
        </p>
      </div>
      <DisputesContainer />
    </div>
  );
}
