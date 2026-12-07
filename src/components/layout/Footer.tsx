import React from "react";
import Link from "next/link";
import PaygridLogo from "@/components/ui/PaygridLogo";

// Update this each year (reading the current date here would make the page dynamic).
const COPYRIGHT_YEAR = 2026;

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "How It Works", href: "/home#how-it-works" },
      { label: "For Vendors", href: "/home#for-vendors" },
      { label: "For Buyers", href: "/home#for-buyers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "FAQs", href: "/home#help-faqs" },
      { label: "Sign In", href: "/auth/login" },
      { label: "Create Account", href: "/auth/register" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-pale-sage/60 font-sans">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Link
              href="/home"
              aria-label="Paygrid Home"
              className="inline-block transition-opacity hover:opacity-90"
            >
              <PaygridLogo />
            </Link>
            <p className="mt-4 max-w-xs text-sm text-charcoal/70">
              Buy with confidence. Sell with peace of mind.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3"
          >
            {FOOTER_LINKS.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold text-deep-teal">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-charcoal/70 transition-colors hover:text-ocean-teal"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-deep-teal/10 pt-6">
          <p className="text-xs text-charcoal/60">
            © {COPYRIGHT_YEAR} PayGrid. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;