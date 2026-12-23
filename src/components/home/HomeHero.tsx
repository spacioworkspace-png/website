import Image from "next/image";
import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { PHONE_DISPLAY, getPlan, priceInText } from "@/lib/site";

/** Lamplit cabin corridor — the LCP image on mobile and desktop. */
const HERO_IMAGE = "/images/hero-corridor.jpg";

const FACTS = [
  { term: "Private cabins", detail: priceInText("solo-cabin") },
  { term: "Your own desk", detail: priceInText("dedicated-desks") },
  { term: "Member access", detail: getPlan("solo-cabin")?.access ?? "24/7" },
  { term: "Internet", detail: "1 Gbps" },
];

export function HomeHero() {
  return (
    <section id="hero" className="on-dark bg-aubergine text-white" aria-labelledby="hero-heading">
      <div className="relative lg:flex lg:min-h-[min(calc(100svh-5rem),54rem)] lg:flex-col lg:justify-end">
        <div className="relative h-[38svh] min-h-[260px] w-full lg:absolute lg:inset-0 lg:h-full">
          <Image
            src={HERO_IMAGE}
            alt="Lamplit corridor of etched-glass private cabins at Spacio Workspace, Basavanagudi, Bangalore"
            fill
            className="object-cover object-[46%_50%] lg:object-[50%_40%]"
            priority
            fetchPriority="high"
            quality={75}
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,#2a1533_0%,rgb(42_21_51/0.25)_38%,transparent_70%)] lg:bg-[linear-gradient(to_top,rgb(42_21_51/0.96)_0%,rgb(42_21_51/0.72)_38%,rgb(42_21_51/0.12)_78%,transparent_100%)]"
            aria-hidden
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:pb-14 lg:pt-56">
          <h1
            id="hero-heading"
            className="max-w-[15ch] text-[clamp(2.625rem,1.5rem+4.6vw,5.25rem)] leading-[1.04]"
          >
            A private office in the heart of Basavanagudi
          </h1>
          <div className="mt-6 lg:flex lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-xl text-lg leading-relaxed text-white/85">
              Spacio Workspace is a boutique coworking space near Gandhi Bazaar, Bangalore. Close the glass door of
              your own cabin, or settle at a desk that is yours every morning.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
              <Link href="/book-tour" className="btn btn-gold w-full sm:w-auto">
                Book a private tour
              </Link>
              <Link href="/pricing" className="btn btn-line-light w-full sm:w-auto">
                See spaces and prices
              </Link>
              <CallLink
                location="home_hero_call"
                variant="inherit"
                className="w-full text-[0.9375rem] font-medium text-white/85 hover:text-white sm:w-auto lg:hidden"
              >
                Call {PHONE_DISPLAY}
              </CallLink>
            </div>
          </div>
        </div>
      </div>

      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 px-4 py-7 sm:px-6 lg:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.term}>
            <dt className="text-sm text-white/70">{fact.term}</dt>
            <dd className="mt-1 text-lg font-medium first-letter:uppercase">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
