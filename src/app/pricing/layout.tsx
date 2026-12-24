import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { PRICING_FAQS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Coworking Prices in Basavanagudi, Bangalore | Spacio",
  description:
    "Day pass ₹200, desk ₹4,000 a month, private cabins from ₹8,500, virtual office ₹15,000 a year. See every Spacio Workspace price in one table.",
  path: "/pricing",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FaqSection items={PRICING_FAQS} title="Pricing questions" />
    </>
  );
}
