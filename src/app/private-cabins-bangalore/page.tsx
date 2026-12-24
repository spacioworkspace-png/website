import { AdLanding } from "@/components/AdLanding";
import { getPlan, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function PrivateCabinsBangalorePage() {
  const plan = getPlan("solo-cabin");

  return (
    <AdLanding
      title="Private cabins in Basavanagudi, Bangalore"
      lead="Lockable cabins for one, three or six people. Yours at any hour, without a long commercial lease."
      price={plan ? priceLabel(plan) : ""}
      image="/images/office-corridor-glass-partitions.jpg"
      imageAlt="Corridor of glass-walled private cabins"
      points={["Solo cabin, from ₹8,500 a month", "3-seater cabin, from ₹16,000 a month", "6-seater cabin, from ₹26,000 a month", "24/7 access with secure entry", "1 Gbps internet", "Meeting rooms on site, booked by the hour"]}
      button="Check cabin availability"
      quoteId="quiet"
      location="private-cabins-bangalore"
      whatsappMessage={WA.privateCabin}
    />
  );
}
