import { HeroContactRow } from "@/components/ContactCtas";
import { SpaceFinder } from "@/components/SpaceFinder";
import { WA } from "@/lib/whatsapp-messages";

export default function PricingPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-4 pt-6 sm:px-6 lg:pt-10">
        <h1 className="max-w-[18ch]">Coworking prices in Basavanagudi, Bangalore</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
          Day passes, dedicated desks, private cabins and a virtual office at one centre near Gandhi Bazaar. Meeting
          rooms are quoted for your date, time and headcount.
        </p>
        <HeroContactRow
          className="mt-7"
          location="membership-hero"
          whatsappMessage={WA.membership}
          whatsappLabel="Check availability"
        />
      </section>
      <SpaceFinder />
    </div>
  );
}
