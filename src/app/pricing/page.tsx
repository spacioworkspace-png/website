import Link from "next/link";
import { HeroContactRow } from "@/components/ContactCtas";
import { GoogleRatingLine } from "@/components/GoogleRatingLine";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PLANS, priceLabel, whatsappUrl } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function PricingPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24 text-center">
        <span className="badge-premium mb-4 inline-block">Prices</span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
          Coworking prices in Basavanagudi, Bangalore
        </h1>
        <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
          Day passes, dedicated desks, private cabins and virtual office at one centre near Gandhi Bazaar.
          Meeting rooms are quoted for your date, time and headcount.
        </p>
        <HeroContactRow
          className="mt-8 justify-center"
          location="membership-hero"
          whatsappMessage={WA.membership}
          whatsappLabel="Check availability"
        />
        <GoogleRatingLine className="mt-6" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="text-2xl font-bold text-neutral-900 text-center mb-8">
          Explore workspace options
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <li
              key={plan.id}
              className="rounded-2xl border border-neutral-200 p-5 bg-white flex flex-col"
            >
              <h3 className="text-lg font-bold text-neutral-900">{plan.name}</h3>
              <p className="mt-2 text-sm text-neutral-600 flex-1">{plan.shortDescription}</p>
              <p className="mt-3 text-sm font-semibold text-neutral-900">{priceLabel(plan)}</p>
              <p className="text-sm text-neutral-600">{plan.startingOption}</p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href={plan.path}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View {plan.name.toLowerCase()} details →
                </Link>
                <a
                  href={whatsappUrl(
                    plan.id.includes("cabin")
                      ? WA.privateCabin
                      : plan.id === "day-pass"
                        ? WA.dayPass
                        : plan.id === "dedicated-desks"
                          ? WA.dedicatedDesk
                          : plan.id === "meeting-rooms"
                            ? WA.meetingRoom
                            : plan.id === "virtual-office"
                              ? WA.virtualOffice
                              : WA.membership
                  )}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {plan.ctaLabel}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <PlanVideoSection showAllTours />
    </div>
  );
}
