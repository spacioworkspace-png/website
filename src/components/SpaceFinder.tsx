import Link from "next/link";
import { PLANS, priceLabel } from "@/lib/site";

const FITS: Record<string, string> = {
  "day-pass": "You are in South Bengaluru for the day, or home is too loud to think in.",
  "dedicated-desks": "You want a routine: the same seat, the same locker, every morning.",
  "solo-cabin": "Your calls are confidential and you need a door that closes.",
  "three-seater-cabin": "You are two or three: co-founders, or a small practice of CAs, lawyers or designers.",
  "six-seater-cabin": "Your team of up to six has outgrown the dining table.",
  "meeting-rooms": "Clients or candidates are coming, and a café will not do.",
  "virtual-office": "Your business needs a Bengaluru address and mail handling, not a seat.",
};

/** Plain-language match from a person's situation to a plan and its price. */
export function SpaceFinder({ title = "Which space is right for you?" }: { title?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28" aria-labelledby="finder-heading">
      <h2 id="finder-heading">{title}</h2>
      <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
        Find the line that sounds like you. If two of them do, take a tour and decide in the room.
      </p>
      <ul className="mt-10 border-t border-neutral-300">
        {PLANS.map((plan) => (
          <li key={plan.id} className="border-b border-neutral-300">
            <Link
              href={plan.path}
              className="group grid gap-x-8 gap-y-1.5 py-6 transition-colors hover:bg-lilac md:grid-cols-[1fr_minmax(9rem,auto)_minmax(11rem,auto)] md:items-baseline md:px-3 lg:grid-cols-[1.7fr_0.8fr_0.7fr]"
            >
              <span className="leading-relaxed text-neutral-700 md:text-lg">{FITS[plan.id]}</span>
              <span className="display text-2xl text-primary underline decoration-neutral-300 decoration-1 underline-offset-[0.3em] group-hover:decoration-current">
                {plan.name}
              </span>
              <span className="font-medium md:text-right">{priceLabel(plan)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
