import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { PricingTable } from "@/components/PricingTable";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { PRICING_FAQS, priceInText } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Coworking Prices in Basavanagudi, Bangalore | Spacio",
  description:
    `Coworking prices in Basavanagudi, Bangalore: day pass ${priceInText("day-pass")}, dedicated desk ${priceInText("dedicated-desks")}, private cabins ${priceInText("solo-cabin")}.`,
  path: "/pricing",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PricingTable />
      <FaqSection items={PRICING_FAQS} title="Pricing questions" />
    </>
  );
}
