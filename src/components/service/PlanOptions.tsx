import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { getPlan, priceLabel, type Plan } from "@/lib/site";

type PlanOptionsProps = {
  planIds: string[];
  trackingLocation: string;
  /** What to know before asking for a price or slot */
  title?: string;
  note?: string;
};

/** Who fits, access hours and price for one or more plans. */
export function PlanOptions({ planIds, trackingLocation, title, note }: PlanOptionsProps) {
  const plans = planIds.map(getPlan).filter((plan): plan is Plan => Boolean(plan));
  if (!plans.length) return null;
  const compare = plans.length > 1;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24" aria-labelledby="starting-options-heading">
      <h2 id="starting-options-heading">{compare ? "Compare cabin sizes and prices" : (title ?? "Price and what you get")}</h2>
      {note ? <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-neutral-700">{note}</p> : null}
      <ul className={`mt-10 grid border-t border-neutral-300 ${compare ? "md:grid-cols-3 md:gap-x-10" : ""}`}>
        {plans.map((plan) => (
          <li key={plan.id} className="border-b border-neutral-300 py-7">
            <h3 className="display text-2xl">
              {compare ? (
                <Link href={plan.path} className="hover:text-primary">
                  {plan.name}
                </Link>
              ) : (
                plan.name
              )}
            </h3>
            <p className="mt-2 text-xl font-medium text-primary">{priceLabel(plan)}</p>
            <dl className={`mt-5 grid gap-4 ${compare ? "" : "sm:grid-cols-3"}`}>
              <div>
                <dt className="text-sm text-neutral-600">Start with</dt>
                <dd>{plan.startingOption}</dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-600">Fits</dt>
                <dd>{plan.capacity}</dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-600">Access</dt>
                <dd>{plan.access}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href="/book-tour" className="btn btn-solid">
          Book a private tour
        </Link>
        <CallLink
          location={`${trackingLocation}-options-call`}
          variant="inherit"
          className="font-semibold text-primary"
        >
          Call for today’s availability
        </CallLink>
        <Link href="/pricing" className="text-link text-primary">
          Compare all prices
        </Link>
      </div>
    </section>
  );
}
