import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { PricingTable } from "@/components/PricingTable";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { PRICING_FAQS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Coworking Membership Options | Spacio Basavanagudi",
  description:
    "Compare day pass, dedicated desk, private cabin, meeting room and virtual office options in Basavanagudi. Rates are shared on enquiry — WhatsApp us or book a tour.",
  path: "/pricing",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <PricingTable />
      <FaqSection items={PRICING_FAQS} title="Before you enquire" />
    </>
  );
}
