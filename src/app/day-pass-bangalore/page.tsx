import { AdLanding } from "@/components/AdLanding";
import { getPlan, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function DayPassBangalorePage() {
  const plan = getPlan("day-pass");

  return (
    <AdLanding
      title="Day pass coworking space in Basavanagudi, Bangalore"
      lead="A proper place to work, just for today, from 9 AM to 7 PM."
      price={plan ? priceLabel(plan) : ""}
      image="/images/workspace-yellow-green-walls.jpg"
      imageAlt="Glass-walled cabins in the shared workspace"
      points={["A seat from 9 AM to 7 PM", "1 Gbps internet", "Tea and coffee", "Printing on request"]}
      note="Day passes are not refundable, so check the date before you pay."
      button="Get a seat"
      need="Day pass"
      hint="For example: today, from 11 AM"
      quoteId="internet"
      location="day-pass-bangalore"
      whatsappMessage={WA.dayPass}
    />
  );
}
