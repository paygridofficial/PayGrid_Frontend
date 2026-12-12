import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/providers/StoreProvider";
import SessionBootstrap from "@/components/providers/SessionBootstrap";
import PwaProvider from "@/components/providers/PwaProvider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PayGrid | Secure payments, held until you are happy",
  description:
    "Collect payments, track orders and manage disputes. PayGrid holds the money safely until the buyer is happy.",
  applicationName: "PayGrid",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "PayGrid",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#174C4F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Suspense fallback={null}>
          <StoreProvider>
            <SessionBootstrap>{children}</SessionBootstrap>
            <PwaProvider />
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
