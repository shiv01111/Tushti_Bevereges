import HeroSection from "@/components/home/HeroSection";
import WhyTushti from "@/components/home/WhyTushti";
import ProductCarousel from "@/components/home/ProductCarousel";
import PackagingSection from "@/components/home/PackagingSection";
import FlavourExperience from "@/components/home/FlavourExperience";
import StatsCounter from "@/components/home/StatsCounter";
import Testimonials from "@/components/home/Testimonials";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tushti Beverages | Taste Happiness In Every Sip",
  description:
    "Premium fruit beverages with Nata De Coco from Rajkot, Gujarat. 7 amazing flavours starting at ₹10. Real fruit. Real taste. Real Tushti.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyTushti />
      <ProductCarousel />
      <StatsCounter />
      <FlavourExperience />
      <PackagingSection />
      <Testimonials />
    </>
  );
}
