import Link from "next/link";
import { PLANS, priceLabel, whatsappUrl } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export function PricingTable() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6" aria-labelledby="plans-table-heading">
      <h2 id="plans-table-heading" className="mb-6">
        Plans at a glance
      </h2>
      <div className="overflow-x-auto">
      <table className="w-full text-left text-[0.9375rem] border-collapse">
        <thead>
          <tr className="border-b border-neutral-200">
            <th className="py-4 pr-6 font-semibold">Workspace</th>
            <th className="py-4 pr-6 font-semibold">Start with</th>
            <th className="py-4 pr-6 font-semibold">Fits</th>
            <th className="py-4 pr-6 font-semibold">Access</th>
            <th className="py-4 pr-6 font-semibold">Price</th>
            <th className="py-4 pr-6 font-semibold">Next step</th>
          </tr>
        </thead>
        <tbody>
          {PLANS.map((plan) => (
            <tr key={plan.id} className="border-b border-neutral-200">
              <td className="py-4 pr-6">
                <Link href={plan.path} className="font-semibold text-primary hover:underline">
                  {plan.name}
                </Link>
              </td>
              <td className="py-4 pr-6 text-neutral-600">{plan.startingOption}</td>
              <td className="py-4 pr-6 text-neutral-600">{plan.capacity}</td>
              <td className="py-4 pr-6 text-neutral-600">{plan.access}</td>
              <td className="py-4 pr-6 text-neutral-600">{priceLabel(plan)}</td>
              <td className="py-4 pr-6">
                <a
                  href={whatsappUrl(WA.membership)}
                  className="font-semibold text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}
