"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  Settings,
  LogOut,
  ChevronRight,
  Link2,
  Package,
  ShieldAlert,
  BadgeCheck,
  MoreHorizontal,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks/useSelector";
import { maskEmail } from "@/lib/maskEmail";
import { getInitials } from "@/lib/getInitials";
import { env } from "@/config/env";
import { useAppDispatch } from "@/store/hooks/useDispatch";
import { clearSession } from "@/store/slices/sessionSlice";
import { baseApi } from "@/store/api/baseApi";

export const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, exact: true },
  {
    label: "Payment requests",
    href: "/dashboard/payment-requests",
    icon: Link2,
  },
  { label: "Orders", href: "/dashboard/orders", icon: Package },
  { label: "Payouts", href: "/dashboard/payouts", icon: Wallet },
  { label: "Disputes", href: "/dashboard/disputes", icon: ShieldAlert },
];

export const ACCOUNT_ITEMS = [
  { label: "Verification", href: "/dashboard/verification", icon: BadgeCheck },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const MOBILE_TAB_ITEMS = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Requests", href: "/dashboard/payment-requests", icon: Link2 },
  { label: "Orders", href: "/dashboard/orders", icon: Package },
  { label: "Payouts", href: "/dashboard/payouts", icon: Wallet },
];

const SIDEBAR_STORAGE_KEY = "paygrid_sidebar_collapsed";

const Sidebar = () => {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const user = useAppSelector((state) => state.session.user);

  const checkActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${env.apiBaseUrl}/auth/logout`, { method: "POST" });
    } catch (error) {}
    dispatch(clearSession());
    dispatch(baseApi.util.resetApiState());
    router.replace("/auth/login");
  };

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {}
      return next;
    });
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === "true") setCollapsed(true);
    } catch {}
  }, []);

  const isMoreActive =
    checkActive("/dashboard/disputes") ||
    checkActive("/dashboard/verification") ||
    checkActive("/dashboard/settings");

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMoreOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [moreOpen]);

  return (
    <>
      {/* Mobile Bottom Sheet Backdrop ("More" drawer) */}
      {moreOpen && (
        <div
          onClick={() => setMoreOpen(false)}
          className="fixed inset-0 z-40 bg-charcoal/55 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Mobile "More" Drawer (Disputes, Verification, Settings, Account) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="More navigation and account"
        className={`fixed inset-x-0 bottom-16 z-50 rounded-t-2xl border-t border-soft-mint/20 bg-deep-teal p-4 text-warm-ivory shadow-2xl transition-all duration-200 ease-out lg:hidden ${
          moreOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-soft-mint/25" />

        <div className="mb-3 flex items-center justify-between border-b border-soft-mint/15 pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft-mint/20 font-heading text-xs font-bold text-soft-mint">
              {getInitials(user?.businessName)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-warm-ivory">
                {user?.businessName || "User"}
              </p>
              <p className="truncate text-[11px] text-pale-sage/65">
                {maskEmail(user?.email)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMoreOpen(false)}
            aria-label="Close more menu"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-soft-mint/15 bg-ocean-teal/25 text-pale-sage hover:bg-ocean-teal/45 hover:text-warm-ivory"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-1">
          <Link
            href="/dashboard/disputes"
            onClick={() => setMoreOpen(false)}
            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              checkActive("/dashboard/disputes")
                ? "bg-ocean-teal text-warm-ivory ring-1 ring-soft-mint/30"
                : "text-pale-sage/85 hover:bg-ocean-teal/35 hover:text-warm-ivory"
            }`}
          >
            <span className="flex items-center gap-3">
              <ShieldAlert className="h-4 w-4 text-soft-mint" />
              <span>Disputes</span>
            </span>
            <ChevronRight className="h-4 w-4 text-pale-sage/55" />
          </Link>

          {ACCOUNT_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = checkActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-ocean-teal text-warm-ivory ring-1 ring-soft-mint/30"
                    : "text-pale-sage/85 hover:bg-ocean-teal/35 hover:text-warm-ivory"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-soft-mint" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="h-4 w-4 text-pale-sage/55" />
              </Link>
            );
          })}
        </div>

        <div className="mt-3 border-t border-soft-mint/15 pt-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-soft-mint/15 bg-ocean-teal/20 px-3.5 py-2.5 text-sm font-medium text-pale-sage/90 transition-colors hover:bg-ocean-teal/40 hover:text-warm-ivory"
          >
            <LogOut className="h-4 w-4 text-soft-mint" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Tab Bar (< lg) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch justify-around border-t border-soft-mint/15 bg-deep-teal/95 px-1 text-warm-ivory shadow-[0_-8px_24px_rgba(15,23,42,0.18)] backdrop-blur-md lg:hidden"
      >
        {MOBILE_TAB_ITEMS.map((tab) => {
          const Icon = tab.icon;
          const active = checkActive(tab.href, tab.exact);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              onClick={() => setMoreOpen(false)}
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
              <Icon
                className={`h-4 w-4 shrink-0 transition-transform ${
                  active ? "scale-105 text-soft-mint" : ""
                }`}
              />
              <span className="truncate leading-none">{tab.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          aria-label="More navigation options"
          className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors ${
            moreOpen || isMoreActive
              ? "text-soft-mint"
              : "text-pale-sage/65 hover:text-warm-ivory"
          }`}
        >
          {(moreOpen || isMoreActive) && (
            <span
              aria-hidden="true"
              className="absolute top-0.5 h-0.5 w-7 rounded-full bg-soft-mint"
            />
          )}
          <MoreHorizontal
            className={`h-4 w-4 shrink-0 transition-transform ${
              moreOpen || isMoreActive ? "scale-105 text-soft-mint" : ""
            }`}
          />
          <span className="truncate leading-none">More</span>
        </button>
      </nav>

      {/* Main Desktop Sidebar Rail — strictly capped at 100dvh */}
      <aside
        aria-label="Primary Sidebar"
        className={`sticky top-0 z-30 hidden h-dvh max-h-dvh shrink-0 flex-col justify-between overflow-hidden border-r border-soft-mint/15 bg-deep-teal text-warm-ivory transition-[width] duration-200 ease-out lg:flex ${
          collapsed ? "w-20" : "w-68"
        }`}
      >
        <div
          className={`flex min-h-0 flex-1 flex-col overflow-y-auto py-4 ${
            collapsed ? "px-2.5" : "px-4"
          }`}
        >
          {/* Brand Header + Collapse Toggle */}
          <div
            className={`mb-5 flex shrink-0 items-center ${
              collapsed ? "flex-col gap-3 px-0" : "justify-between px-2"
            }`}
          >
            <Link
              href="/home"
              title="Paygrid Home"
              className="group inline-flex items-center gap-2.5"
            >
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
              {!collapsed && (
                <span className="font-heading text-2xl font-bold tracking-tight text-warm-ivory">
                  Paygrid
                </span>
              )}
            </Link>

            <div className="flex items-center gap-1.5">
              {/* {!collapsed && (
                <span className="rounded-full border border-soft-mint/25 bg-ocean-teal/40 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-soft-mint">
                  NGN
                </span>
              )} */}
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-expanded={!collapsed}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-soft-mint/15 bg-ocean-teal/25 text-pale-sage/80 transition-colors hover:bg-ocean-teal/50 hover:text-warm-ivory"
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4 text-soft-mint" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Primary Navigation */}
          <div className="space-y-1">
            {!collapsed ? (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-pale-sage/55">
                Workspace
              </p>
            ) : (
              <div className="mx-auto mb-2 h-px w-6 bg-soft-mint/15" />
            )}

            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = checkActive(item.href, item.exact);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={`group flex items-center rounded-xl py-2 text-sm font-medium transition-all duration-150 ${
                    collapsed ? "justify-center px-0" : "justify-between px-3.5"
                  } ${
                    isActive
                      ? "bg-ocean-teal text-warm-ivory shadow-xs ring-1 ring-soft-mint/30"
                      : "text-pale-sage/80 hover:bg-ocean-teal/35 hover:text-warm-ivory"
                  }`}
                >
                  <span
                    className={`flex items-center ${
                      collapsed ? "justify-center" : "gap-3"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-soft-mint"
                          : "text-pale-sage/65 group-hover:text-soft-mint"
                      }`}
                    />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </span>

                  {!collapsed && isActive ? (
                    <ChevronRight className="h-4 w-4 shrink-0 text-soft-mint" />
                  ) : null}
                </Link>
              );
            })}
          </div>

          {/* Secondary Navigation */}
          <div className="mt-4 space-y-1 border-t border-soft-mint/15 pt-3.5">
            {!collapsed && (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-pale-sage/55">
                System
              </p>
            )}
            {ACCOUNT_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = checkActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={`group flex items-center rounded-xl py-2 text-sm font-medium transition-all duration-150 ${
                    collapsed ? "justify-center px-0" : "gap-3 px-3.5"
                  } ${
                    isActive
                      ? "bg-ocean-teal text-warm-ivory ring-1 ring-soft-mint/30"
                      : "text-pale-sage/80 hover:bg-ocean-teal/35 hover:text-warm-ivory"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive
                        ? "text-soft-mint"
                        : "text-pale-sage/65 group-hover:text-soft-mint"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Footer Account Block */}
        <div
          className={`shrink-0 border-t border-soft-mint/15 bg-ocean-teal/20 ${
            collapsed ? "p-2.5" : "p-3"
          }`}
        >
          <div
            className={`flex items-center rounded-xl border border-soft-mint/15 bg-deep-teal/70 p-2 ${
              collapsed ? "flex-col gap-2" : "justify-between gap-2"
            }`}
          >
            <div
              title={
                collapsed
                  ? `${user?.businessName || "User"} (${maskEmail(user?.email)})`
                  : undefined
              }
              className={`flex min-w-0 items-center ${
                collapsed ? "justify-center" : "gap-2.5"
              }`}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-soft-mint/20 font-heading text-xs font-bold text-soft-mint">
                {getInitials(user?.businessName)}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-warm-ivory">
                    {user?.businessName || "User"}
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
              title="Sign out"
              onClick={handleLogout}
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

export default Sidebar;
