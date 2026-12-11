"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShieldAlert,
  LogOut,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks/useSelector";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { clearSession } from "@/store/slices/sessionSlice";
import { baseApi } from "@/store/api/baseApi";
import { useLogoutMutation } from "@/store/api/authApi";
import { useSidebarCollapsed } from "@/lib/useSidebarCollapsed";
import { useHydrated } from "@/lib/useHydrated";
import { maskEmail } from "@/lib/maskEmail";
import { getInitials } from "@/lib/getInitials";

export const ADMIN_NAV_ITEMS = [
  { label: "Disputes", href: "/admin/disputes", icon: ShieldAlert },
];

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <path
        d="M3 5.5C3 4.67157 3.67157 4 4.5 4H12.5V12.5H3V5.5Z"
        className="fill-soft-mint stroke-soft-mint"
        strokeWidth="1.2"
      />
      <path
        d="M15.5 3.5L24.5 2C25.0523 1.90795 25.5 2.33379 25.5 2.89375V12.5H15.5V3.5Z"
        className="fill-warm-ivory/15 stroke-pale-sage"
        strokeWidth="1.2"
      />
      <path
        d="M3 15.5H12.5V24L4 25.5C3.44772 25.5921 3 25.1662 3 24.6062V15.5Z"
        className="fill-warm-ivory/15 stroke-pale-sage"
        strokeWidth="1.2"
      />
      <path
        d="M15.5 15.5H25.5V22.5C25.5 23.3284 24.8284 24 24 24H15.5V15.5Z"
        className="fill-pale-sage stroke-pale-sage"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const AdminSidebar = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const hydrated = useHydrated();
  const [collapsed, setCollapsed] = useSidebarCollapsed();
  const sessionUser = useAppSelector((state) => state.session.user);
  const user = hydrated ? sessionUser : null;
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  const checkActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch {}
    dispatch(clearSession());
    dispatch(baseApi.util.resetApiState());
    router.replace("/auth/login");
  };

  return (
    <>
      {/* Mobile Bottom Tab Bar (< lg) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch justify-around border-t border-soft-mint/15 bg-deep-teal/95 px-1 text-warm-ivory shadow-[0_-8px_24px_rgba(15,23,42,0.18)] backdrop-blur-md lg:hidden"
      >
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = checkActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors ${
                active
                  ? "text-soft-mint"
                  : "text-pale-sage/65 hover:text-warm-ivory"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0.5 h-0.5 w-7 rounded-full bg-soft-mint"
                />
              )}
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate leading-none">{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium text-pale-sage/65 transition-colors hover:text-warm-ivory"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span className="truncate leading-none">Sign out</span>
        </button>
      </nav>

      {/* Desktop Sidebar Rail */}
      <aside
        aria-label="Admin Sidebar"
        className={`sticky top-0 z-30 hidden h-dvh max-h-dvh shrink-0 flex-col justify-between overflow-visible border-r border-soft-mint/15 bg-deep-teal text-warm-ivory transition-[width] duration-200 ease-out lg:flex ${
          collapsed ? "w-20" : "w-68"
        }`}
      >
        <div
          className={`flex min-h-0 flex-1 flex-col py-4 ${collapsed ? "overflow-visible px-2.5" : "overflow-y-auto px-4"}`}
        >
          {/* Brand + collapse toggle */}
          <div
            className={`mb-5 flex shrink-0 items-center ${collapsed ? "flex-col gap-3 px-0" : "justify-between px-2"}`}
          >
            <Link
              href="/admin/disputes"
              aria-label="Paygrid Admin"
              className="group relative inline-flex items-center gap-2.5"
            >
              <LogoMark />
              {!collapsed && (
                <span className="font-heading text-2xl font-bold tracking-tight text-warm-ivory">
                  Paygrid
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-soft-mint/15 bg-ocean-teal/25 text-pale-sage/80 transition-colors hover:bg-ocean-teal/50 hover:text-warm-ivory"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4 text-soft-mint" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <div className="space-y-1">
            {!collapsed ? (
              <div className="mb-2 flex items-center gap-2 px-3">
                <span className="h-1 w-1 rounded-full bg-soft-mint/65" />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pale-sage/60">
                  Admin
                </p>
              </div>
            ) : (
              <div className="mx-auto mb-2 h-px w-6 bg-soft-mint/15" />
            )}

            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = checkActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  className={`group relative flex items-center rounded-xl py-2.5 text-sm font-medium transition-all duration-150 ${
                    collapsed ? "justify-center px-0" : "justify-between px-3.5"
                  } ${
                    isActive
                      ? "bg-ocean-teal text-warm-ivory shadow-xs ring-1 ring-soft-mint/30"
                      : "text-pale-sage/80 hover:bg-ocean-teal/35 hover:text-warm-ivory"
                  }`}
                >
                  <span
                    className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-soft-mint"
                          : "text-pale-sage/65 group-hover:text-soft-mint"
                      }`}
                    />
                    {!collapsed && (
                      <span className="truncate tracking-[-0.01em]">
                        {item.label}
                      </span>
                    )}
                  </span>
                  {!collapsed && isActive ? (
                    <ChevronRight className="h-4 w-4 shrink-0 text-soft-mint" />
                  ) : null}

                  {collapsed && (
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute left-full z-50 ml-3 flex items-center whitespace-nowrap rounded-lg border border-soft-mint/30 bg-deep-teal px-3 py-1.5 font-sans text-xs font-semibold text-warm-ivory opacity-0 shadow-lg transition-all duration-150 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                    >
                      {item.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Footer account block */}
        <div
          className={`shrink-0 border-t border-soft-mint/15 bg-ocean-teal/20 ${collapsed ? "p-2.5" : "p-3"}`}
        >
          <div
            className={`flex items-center rounded-xl border border-soft-mint/15 bg-deep-teal/70 p-2 ${collapsed ? "flex-col gap-2" : "justify-between gap-2"}`}
          >
            <div
              className={`flex min-w-0 items-center ${collapsed ? "justify-center" : "gap-2.5"}`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-soft-mint/20 font-heading text-xs font-bold text-soft-mint">
                {getInitials(user?.name)}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-warm-ivory">
                    {user?.name || "Admin"}
                  </p>
                  <p className="truncate text-[11px] text-pale-sage/65">
                    {maskEmail(user?.email)}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="Sign out"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-pale-sage/75 transition-colors hover:bg-ocean-teal/50 hover:text-warm-ivory"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
