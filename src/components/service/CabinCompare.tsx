import Link from "next/link";
import { SeatsIcon } from "@/components/MotionIcons";
import { PlayInView } from "@/components/PlayInView";
import { getPlan, priceLabel } from "@/lib/site";

const ROWS = [
  { id: "solo-cabin", seats: 1, suits: "One person who takes private calls" },
  { id: "three-seater-cabin", seats: 3, suits: "Co-founders or a partner team" },
  { id: "six-seater-cabin", seats: 6, suits: "A team that works together daily" },
];

/** Cabin sizes side by side, with the price per seat worked out from the plan price. */
export function CabinCompare() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 md:pt-20" aria-labelledby="cabin-sizes-heading">
      <h2 id="cabin-sizes-heading" className="text-3xl text-neutral-900 md:text-4xl">
        Three sizes
      </h2>
      <PlayInView className="mt-6 grid gap-x-8 md:grid-cols-3">
        {ROWS.map(({ id, seats, suits }) => {
          const plan = getPlan(id);
          if (!plan?.price) return null;
          const perSeat = Math.round(plan.price.amount / seats).toLocaleString("en-IN");
          return (
            <li key={id} className="accent-rule py-6">
              <SeatsIcon seats={seats} />
              <h3 className="text-xl font-semibold text-neutral-900">
                <Link href={plan.path} className="hover:underline">
                  {plan.name}
                </Link>
              </h3>
              <p className="mt-1 text-neutral-700">{suits}</p>
              <p className="mt-4 text-lg font-semibold text-neutral-900">{priceLabel(plan)}</p>
              {seats > 1 ? <p className="text-neutral-700">About ₹{perSeat} a seat</p> : null}
            </li>
          );
        })}
      </PlayInView>
    </section>
  );
}
