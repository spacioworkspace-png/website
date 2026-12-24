import { AdLanding } from "@/components/AdLanding";
import { PricingTable } from "@/components/PricingTable";
import { WA } from "@/lib/whatsapp-messages";

export default function PricingBangalorePage() {
  return (
    <AdLanding
      title="Coworking prices in Basavanagudi, Bangalore"
      lead="Every plan at one centre near Gandhi Bazaar. Ask for an exact quote for yours."
      price={"Day pass ₹200, desk ₹4,000 a month, cabins from ₹8,500"}
      image="/images/office-corridor-glass-partitions.jpg"
      imageAlt="Corridor of glass-walled private cabins"
      points={["24/7 access for cabin and desk members", "1 Gbps internet", "Monthly memberships, without a long commercial lease", "A free private tour before you decide"]}
      button="Get my exact quote"
      quoteId="desk"
      location="pricing-bangalore"
      whatsappMessage={WA.quoteExact}
    >
      <div className="py-12 md:py-16">
        <PricingTable origin="pricing-bangalore" />
      </div>
    </AdLanding>
  );
}
