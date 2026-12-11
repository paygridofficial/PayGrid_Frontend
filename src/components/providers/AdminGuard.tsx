"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks/useSelector";
import { isAdminRole } from "@/lib/roles";

/** Private routing for /admin. Only a signed-in admin gets in. */
export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const status = useAppSelector((state) => state.session.status);
  const user = useAppSelector((state) => state.session.user);

  const isAuthenticated = status === "authenticated";
  const isAdmin = isAdminRole(user?.role);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/auth/login");
    // A vendor who types /admin goes back to their own dashboard
    else if (isAuthenticated && !isAdmin) router.replace("/dashboard");
  }, [status, isAuthenticated, isAdmin, router]);

  const allowed = isAuthenticated && isAdmin;

  return (
    <>
      <div inert={!allowed}>{children}</div>

      {!allowed && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Verifying admin access"
          className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-4 bg-warm-ivory px-6 text-charcoal select-none"
        >
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-pale-sage border-t-ocean-teal" />
          <span className="font-heading text-2xl font-bold tracking-tight text-deep-teal">
            Pay<span className="text-ocean-teal">grid</span>
          </span>
          <span className="rounded-full border border-ocean-teal/15 bg-pale-sage/45 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-deep-teal/85">
            Verifying Access
          </span>
        </div>
      )}
    </>
  );
}
