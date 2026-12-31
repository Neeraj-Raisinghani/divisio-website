import type { Metadata } from "next";
import ProductHero from "@/components/product/ProductHero";
import LoggingCapabilitiesSection from "@/components/product/LoggingCapabilitiesSection";
import ControlLevelsSection from "@/components/product/ControlLevelsSection";
import HighlightsSection from "@/components/product/HighlightsSection";
import SubPagesSection from "@/components/product/SubPagesSection";

export const metadata: Metadata = {
  title: "Product",
  description: "Everything Divisio does: debt simplification, flexible splits, real-time balances, record-a-payment, recurring expenses, multi-currency, AI insights, and bill attachments.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product" },
  openGraph: { images: ["/opengraph-image"], title: "Product | Divisio", description: "Debt simplification, flexible splits, real-time balances, and everything else Divisio does.", url: "https://divisio.neerajraisinghani.com/product" },
};

export default function ProductPage() {
  return (
    <>
      <ProductHero />
      <LoggingCapabilitiesSection />
      <HighlightsSection />
      <SubPagesSection />
      <ControlLevelsSection />
    </>
  );
}
