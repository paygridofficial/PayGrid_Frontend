import Hero from "@/components/website/Hero";
import HowItWorks from "@/components/website/HowItWorks";
import ForVendors from "@/components/website/ForVendors";
import ForBuyers from "@/components/website/ForBuyers";
import Transparency from "@/components/website/Transparency";
import FaqSection from "@/components/website/FaqSection";
import CtaBanner from "@/components/website/CtaBanner";

export const metadata = {
  title: "PayGrid | Buy with confidence. Sell with peace of mind.",
  description:
    "PayGrid makes every online transaction more transparent. Pay securely, confirm delivery and give both sides peace of mind.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <ForVendors />
      <ForBuyers />
      <Transparency />
      <FaqSection />
      <CtaBanner />
    </>
  );
}