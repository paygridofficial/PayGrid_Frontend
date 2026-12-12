import type { Metadata } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/providers/StoreProvider";
import SessionBootstrap from "@/components/providers/SessionBootstrap";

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
  title: {
    default: "PayGrid | Secure Payments, Clear Records",
    template: "%s | PayGrid",
  },
  description:
    "PayGrid helps businesses manage online payments with verified payment records, clear transaction visibility and structured dispute handling.",
  applicationName: "PayGrid",
  keywords: [
    "PayGrid",
    "secure payments",
    "payment management",
    "transaction tracking",
    "online business payments",
  ],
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
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
