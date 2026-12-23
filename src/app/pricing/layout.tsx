import type { Metadata } from "next";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { FaqSection } from "@/components/FaqSection";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PricingTable } from "@/components/PricingTable";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { PRICING_FAQS, priceInText } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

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
      <PlanVideoSection showAllTours />
      <ClosingInvitation
        title="See what the price buys you"
        body="Take a free tour, sit at the desk or in the cabin, and get your exact quote, including GST and any deposit."
        whatsappMessage={WA.membership}
        location="pricing_final"
      />
    </>
  );
}
