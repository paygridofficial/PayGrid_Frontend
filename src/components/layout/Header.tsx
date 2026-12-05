"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import PaygridLogo from "../ui/PaygridLogo";

const HEADER_EASE = [0.22, 1, 0.36, 1] as const;

const navContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.14,
    },
  },
};

const navItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -6,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: HEADER_EASE,
    },
  },
};

const NAV_ITEMS = [
  { label: "Home", href: "/home" },
  { label: "How It Works", href: "/home#how-it-works" },
  { label: "For Vendors", href: "/home#for-vendors" },
  { label: "For Buyers", href: "/home#for-buyers" },
  { label: "Help / FAQs", href: "/home#help-faqs" },
];

const Header = () => {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [activeNav, setActiveNav] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/home") {
      setActiveNav("");
      return;
    }

    const syncHash = () => {
      const hash = window.location.hash;
      const matched = NAV_ITEMS.find((item) => item.href.endsWith(hash));
      if (hash && matched) {
        setActiveNav(matched.label);
      } else {
        setActiveNav("Home");
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full px-3 py-4 font-sans sm:px-6 sm:py-5">
      <motion.nav
        aria-label="Main Navigation"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: HEADER_EASE }}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-3xl border border-soft-mint/60 bg-warm-ivory/85 px-4 py-3 shadow-sm backdrop-blur-md md:pr-3 md:pl-6"
      >
        {/* Brand Lockup */}
        <Link
          href="/"
          onClick={() => setActiveNav("Home")}
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label="Paygrid Home"
        >
          <PaygridLogo />
        </Link>

        {/* Center Links */}
        <motion.ul
          variants={prefersReducedMotion ? undefined : navContainerVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <motion.li key={item.label} variants={navItemVariants}>
                <Link
                  href={item.href}
                  onClick={() => setActiveNav(item.label)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[14.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-ocean-teal"
                      : "text-charcoal/80 hover:text-ocean-teal"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : "header-active-pill"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-ocean-teal"
                    />
                  )}
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Desktop Auth Actions */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: HEADER_EASE }}
          className="hidden items-center gap-5 md:flex"
        >
          <Link
            href="/auth/login"
            className="text-[14.5px] font-medium whitespace-nowrap text-charcoal/80 transition-colors hover:text-ocean-teal"
          >
            Sign In
          </Link>
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.14, ease: HEADER_EASE }}
          >
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center rounded-2xl bg-deep-teal px-6 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-warm-ivory transition-colors duration-200 hover:bg-ocean-teal"
            >
              Sign Up
            </Link>
          </motion.div>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-charcoal transition-colors hover:bg-pale-sage/75 md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </motion.nav>

      {/* Animated Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -10, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.985 }
            }
            transition={{ duration: 0.22, ease: HEADER_EASE }}
            className="mx-auto mt-2.5 max-w-6xl rounded-3xl border border-soft-mint/60 bg-warm-ivory/95 p-4 shadow-lg backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.label;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        setActiveNav(item.label);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "bg-pale-sage text-ocean-teal"
                          : "text-charcoal/85 hover:bg-pale-sage/50"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-ocean-teal" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3.5 flex flex-col gap-2 border-t border-soft-mint/35 pt-3.5">
              <Link
                href="/auth/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-xl py-2.5 text-center text-[15px] font-medium text-charcoal transition-colors hover:bg-pale-sage/50"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-2xl bg-deep-teal py-3 text-center text-[15px] font-medium text-warm-ivory transition-colors hover:bg-ocean-teal"
              >
                Sign Up
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
