import AdminDisputesContainer from "@/components/admin/AdminDisputesContainer";

export const metadata = { title: "Disputes | Paygrid Admin" };

export default function AdminDisputesPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-charcoal">
          Disputes
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Every dispute on the platform, with the buyer&apos;s phone number, so
          PayGrid can investigate and decide.
        </p>
      </div>

      <AdminDisputesContainer />
    </div>
  );
}
