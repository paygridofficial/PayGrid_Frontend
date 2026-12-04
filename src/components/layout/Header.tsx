"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import PaygridLogo from '../ui/PaygridLogo';

const Header = () => {
  const [activeNav, setActiveNav] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'For Vendors', href: '/#for-vendors' },
    { label: 'For Buyers', href: '/#for-buyers' },
    { label: 'Help /FAQs', href: '/#help-faqs' },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full px-2 py-6 font-sans">
      <nav
        aria-label="Main Navigation"
        className="mx-auto flex max-w-[90%] items-center justify-between rounded-3xl border border-soft-mint/60 bg-background/85 px-5 py-2.5 shadow-sm backdrop-blur-md md:pl-7 md:pr-3"
      >
        <Link
          href="/"
          onClick={() => setActiveNav('Home')}
          className="transition-opacity hover:opacity-90"
          aria-label="Paygrid Home"
        >
          <PaygridLogo />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navItems.map((item) => {
            const isActive = activeNav === item.label;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setActiveNav(item.label)}
                  className={`text-[15px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-ocean-teal'
                      : 'text-charcoal/85 hover:text-ocean-teal'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop Auth Actions */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/auth/login"
            className="text-[15px] font-medium text-charcoal/85 transition-colors hover:text-ocean-teal"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="rounded-2xl bg-deep-teal px-7 py-3 text-[15px] font-medium text-warm-ivory transition-colors duration-200 hover:bg-ocean-teal"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-full p-2 text-charcoal hover:bg-pale-sage md:hidden"
        >
          <svg
            className="h-6 w-6"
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
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-3 max-w-6xl rounded-3xl border border-soft-mint/60 bg-warm-ivory/95 p-5 shadow-md backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setActiveNav(item.label);
                      setMobileMenuOpen(false);
                    }}
                    className={`block rounded-xl px-3 py-2 text-[15px] font-medium ${
                      isActive
                        ? 'bg-pale-sage text-ocean-teal'
                        : 'text-charcoal/85 hover:bg-pale-sage/50'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-soft-mint/30 pt-4">
            <Link
              href="/signin"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full rounded-xl py-2.5 text-center text-[15px] font-medium text-charcoal hover:bg-pale-sage/50"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full rounded-2xl bg-deep-teal py-3 text-center text-[15px] font-medium text-warm-ivory hover:bg-ocean-teal"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;