"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GuestGuard from "@/components/providers/GuestGuard";
import PaygridLogo from "@/components/ui/PaygridLogo";

interface AuthSlide {
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

interface AuthLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  slides?: AuthSlide[];
}


const DEFAULT_SLIDES: AuthSlide[] = [
  {
    label: "PAYMENT COLLECTION",
    title: "Make collecting payments simpler.",
    description:
      "Give your customers a convenient way to make payments while keeping your transactions organised.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=85",
    alt: "Customer completing a digital payment",
  },
  {
    label: "PAYMENT VERIFICATION",
    title: "Know when a payment is confirmed.",
    description:
      "Verify incoming transactions and make payment decisions with confidence instead of relying on screenshots or transfer receipts.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&q=85",
    alt: "Financial documents and payment records",
  },
  {
    label: "TRANSACTION TRACKING",
    title: "Keep every transaction in sight.",
    description:
      "Access your payment records and follow your transaction activity from one organised platform.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=85",
    alt: "Business financial analytics dashboard",
  },
  {
    label: "FINANCIAL VISIBILITY",
    title: "Get a clearer view of your payments.",
    description:
      "Understand your business payment activity with organised records and useful financial insights.",
    image:
      "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=1000&q=85",
    alt: "Business financial planning and calculations",
  },
];


const AuthLayout = ({
  children,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  slides = DEFAULT_SLIDES,
}: AuthLayoutProps) => {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const year = new Date().getFullYear();

  const safeSlides = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const activeSlide = safeSlides[activeIndex % safeSlides.length];

  const currentImage =
    activeIndex === 0 && imageSrc ? imageSrc : activeSlide.image;
  const currentAlt =
    activeIndex === 0 && imageAlt ? imageAlt : activeSlide.alt;

  useEffect(() => {
    if (isPaused || safeSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % safeSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, safeSlides.length]);

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % safeSlides.length);
  };

  const goToPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + safeSlides.length) % safeSlides.length
    );
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrevious();
    }
  };



  const page = (
    <div className="min-h-dvh w-full bg-background font-sans text-charcoal lg:grid lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
          <aside className="relative hidden h-full w-full flex-col justify-between overflow-hidden bg-deep-teal px-10 py-8 text-warm-ivory lg:flex xl:px-14">
        <Image
          key={currentImage}
          src={currentImage}
          alt={currentAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center transition-all duration-700"
          priority={activeIndex === 0}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-deep-teal/85 via-deep-teal/55 to-deep-teal/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ocean-teal/25 mix-blend-multiply"
        />

        <div className="relative z-10 flex shrink-0">
          <Link
            href="/"
            aria-label="Paygrid Home"
            className="inline-flex items-center justify-center rounded-xl px-3.5 py-1.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
          >
            <PaygridLogo variant="light" />
          </Link>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Paygrid product highlights"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative z-10 mt-auto pb-6 focus-visible:outline-none"
        >
          <div key={activeIndex} aria-live="polite" className="max-w-lg">
            <p className="text-[11px] font-semibold tracking-widest text-soft-mint">
              {activeSlide.label}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-warm-ivory xl:text-[34px] xl:leading-tight">
              {activeSlide.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-pale-sage/90 xl:text-base">
              {activeSlide.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Slide selector"
            >
              {safeSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show slide ${index + 1}: ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint ${
                      isActive
                        ? "w-7 bg-soft-mint"
                        : "w-2 bg-pale-sage/40 hover:bg-pale-sage/80"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-soft-mint/35 bg-deep-teal/60 text-warm-ivory backdrop-blur-sm transition-colors hover:bg-ocean-teal/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
              >
                <span aria-hidden="true">&#8592;</span>
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-soft-mint/35 bg-deep-teal/60 text-warm-ivory backdrop-blur-sm transition-colors hover:bg-ocean-teal/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
              >
                <span aria-hidden="true">&#8594;</span>
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-soft-mint/20 pt-4 text-xs text-pale-sage/80">
          <span suppressHydrationWarning>&copy; {year || "2026"} Paygrid</span>
          <Link
            href="/#help-faqs"
            className="transition-colors hover:text-warm-ivory"
          >
            Help &amp; FAQs
          </Link>
        </div>
      </aside>

      <main className="flex min-h-dvh flex-col justify-between px-5 py-6 sm:px-10 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:px-14 lg:py-8">
        <div className="flex shrink-0 items-center justify-between lg:hidden">
          <Link href="/" aria-label="Paygrid Home">
            <PaygridLogo />
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-charcoal/80 transition-colors hover:text-ocean-teal"
          >
            Back to Home
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-4">
          {(title || subtitle) && (
            <div className="mb-6">
              {title && (
                <h1 className="font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {children}
        </div>
      </main>
    </div>
  );

  // Change password is for signed-in users, so it is not guarded
  if (pathname === "/auth/change-password") return page;
  return <GuestGuard>{page}</GuestGuard>;
};

export default AuthLayout;