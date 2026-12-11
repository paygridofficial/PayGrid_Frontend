import { Suspense } from "react";
import AdminDisputeDetailContainer from "@/components/Admin/AdminDisputeDetailContainer";
// import AdminLoader from "@/components/admin/AdminLoader";
// import AdminLoader from "@/components/Admin/AdminLoader";
import AdminLoader from "@/components/Admin/AdminLoader";

export const metadata = {
  title: "Dispute | Paygrid Admin",
  robots: { index: false },
};

export default function AdminDisputeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<AdminLoader title="Loading dispute" />}>
      <DisputeContent params={params} />
    </Suspense>
  );
}

async function DisputeContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AdminDisputeDetailContainer id={decodeURIComponent(id)} />;
}
