import Link from "next/link";
import { WhatsAppLink } from "@/components/ContactCtas";
import { PLANS, priceLabel } from "@/lib/site";
import { whatsappMessageForPlan } from "@/lib/whatsapp-messages";

const SEATS: Record<string, number> = { "three-seater-cabin": 3, "six-seater-cabin": 6 };

/** Every plan and price in one table. On phones the hours move under the plan name. */
export function PricingTable({ origin = "pricing", heading }: { origin?: string; /** Shown above the table. Without it the heading is for screen readers only. */ heading?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4" aria-labelledby="plans-table-heading">
      <h2 id="plans-table-heading" className={heading ? "mb-6 text-3xl text-neutral-900 md:text-4xl" : "sr-only"}>
        {heading ?? "All prices"}
      </h2>
      <table className="w-full border-collapse text-left">
        <thead className="border-b-2 border-primary text-sm text-neutral-900">
          <tr>
            <th scope="col" className="py-3 pr-4 font-semibold">Workspace</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">For</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold md:table-cell">Access</th>
            <th scope="col" className="py-3 pr-4 font-semibold">Price</th>
            <th scope="col" className="hidden py-3 font-semibold sm:table-cell">Ask</th>
          </tr>
        </thead>
        <tbody>
          {PLANS.map((plan) => {
            const seats = SEATS[plan.id];
            return (
              <tr key={plan.id} className="border-b border-neutral-200 align-top">
                <th scope="row" className="py-4 pr-4 font-normal">
                  <Link
                    href={plan.path}
                    className="inline-flex min-h-[32px] items-center text-lg font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4"
                  >
                    {plan.name}
                  </Link>
                  <span className="block text-sm text-neutral-600 md:hidden">
                    {plan.capacity}. {plan.access}.
                  </span>
                </th>
                <td className="hidden py-5 pr-4 text-neutral-700 md:table-cell">{plan.capacity}</td>
                <td className="hidden py-5 pr-4 text-neutral-700 md:table-cell">{plan.access}</td>
                <td className="py-5 pr-4 font-semibold text-neutral-900">
                  {priceLabel(plan)}
                  {seats && plan.price ? (
                    <span className="block text-sm font-normal text-neutral-600">
                      About ₹{Math.round(plan.price.amount / seats).toLocaleString("en-IN")} a seat
                    </span>
                  ) : null}
                </td>
                <td className="hidden py-2 sm:table-cell">
                  <WhatsAppLink
                    location={`${origin}-${plan.id}`}
                    message={whatsappMessageForPlan(plan.id)}
                    variant="inherit"
                    className="font-medium text-[#0f7a43] hover:underline"
                  >
                    WhatsApp
                  </WhatsAppLink>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
