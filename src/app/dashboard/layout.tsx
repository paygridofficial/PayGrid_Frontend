import CreatePaymentRequestModal from "@/components/dashboard/CreatePaymentRequestModal";
import Sidebar from "@/components/layout/Sidebar";
import AuthGuard from "@/components/providers/AuthGuard";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="relative flex min-h-dvh flex-col bg-warm-ivory text-charcoal lg:h-dvh lg:flex-row lg:overflow-hidden">
        {/* Subtle top ambient wash across the workspace */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 h-56 bg-linear[-to-b from-pale-sage/45 via-warm-ivory/25 to-transparent"
        />

        {/* Desktop rail + mobile bottom tab navigation */}
        <Sidebar />

        {/* Scrollable Workspace Canvas */}
        <main
          id="main-content"
          className="relative z-10 min-w-0 flex-1 overflow-x-hidden overflow-y-auto px-4 pt-5 pb-24 sm:px-6 sm:pt-6 sm:pb-24 md:px-8 lg:px-10 lg:py-3.5"
        >
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
      <CreatePaymentRequestModal />
    </AuthGuard>
  );
}
