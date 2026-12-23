import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { getPlan, priceLabel, type Plan } from "@/lib/site";

type PlanOptionsProps = {
  planIds: string[];
  trackingLocation: string;
};

/** Smallest way to start, who fits, access hours and price for one or more plans. */
export function PlanOptions({ planIds, trackingLocation }: PlanOptionsProps) {
  const plans = planIds.map(getPlan).filter((plan): plan is Plan => Boolean(plan));
  if (!plans.length) return null;

  return (
    <section className="bg-white py-12 md:py-16" aria-labelledby="starting-options-heading">
      <div className="mx-auto max-w-5xl px-4">
        <h2 id="starting-options-heading" className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-6">
          {plans.length > 1 ? "Compare cabin sizes and prices" : "Price and what you get"}
        </h2>
        <ul className={`grid gap-4 ${plans.length > 1 ? "md:grid-cols-3" : ""}`}>
          {plans.map((plan) => (
            <li key={plan.id} className="rounded-2xl border border-neutral-200 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-neutral-900">
                {plans.length > 1 ? (
                  <Link href={plan.path} className="hover:text-primary hover:underline">
                    {plan.name}
                  </Link>
                ) : (
                  plan.name
                )}
              </h3>
              <p className="mt-1 font-semibold text-neutral-900">{priceLabel(plan)}</p>
              <dl
                className={`mt-4 grid gap-3 text-sm text-neutral-700 ${plans.length > 1 ? "" : "sm:grid-cols-3"}`}
              >
                <div>
                  <dt className="font-semibold text-neutral-900">Start with</dt>
                  <dd>{plan.startingOption}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-neutral-900">Fits</dt>
                  <dd>{plan.capacity}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-neutral-900">Access</dt>
                  <dd>{plan.access}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/book-tour"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
          >
            Book a free tour
          </Link>
          <CallLink location={`${trackingLocation}-options-call`}>Call for today’s availability</CallLink>
          <Link
            href="/pricing"
            className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline"
          >
            Compare all prices
          </Link>
        </div>
      </div>
    </section>
  );
}
