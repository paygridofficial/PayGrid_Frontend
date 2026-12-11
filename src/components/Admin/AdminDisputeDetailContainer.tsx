"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetAdminDisputeQuery } from "@/store/api/adminDisputesApi";
import AdminDisputeDetailView from "./AdminDisputeDetailView";
import AdminLoader from "./AdminLoader";

export default function AdminDisputeDetailContainer({ id }: { id: string }) {
  const sessionStatus = useAppSelector((state) => state.session.status);

  const { data, isError, error, refetch } = useGetAdminDisputeQuery(id, {
    skip: sessionStatus !== "authenticated",
  });

  if (isError) {
    const notFound =
      typeof error === "object" &&
      error !== null &&
      "status" in error &&
      error.status === 404;

    return (
      <div
        role="alert"
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        {notFound
          ? "We couldn't find that dispute. "
          : "We couldn't load this dispute. "}
        {!notFound && (
          <button type="button" onClick={() => refetch()} className="font-semibold underline">
            Try again
          </button>
        )}{" "}
        <Link href="/admin/disputes" className="font-semibold underline">
          Back to all disputes
        </Link>
      </div>
    );
  }

  if (!data) {
    return <AdminLoader title="Loading dispute" hint="Fetching the order and audit trail..." />;
  }

  return <AdminDisputeDetailView dispute={data} />;
}
