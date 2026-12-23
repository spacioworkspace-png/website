import Link from "next/link";
import { PLANS, priceLabel } from "@/lib/site";

type RelatedLink = {
  href: string;
  label: string;
};

export function RelatedPlans({ links }: { links: RelatedLink[] }) {
  return (
    <section className="bg-lilac" aria-labelledby="related-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-16">
        <h2 id="related-heading" className="lg:col-span-4">
          Other ways to work here
        </h2>
        <ul className="border-t border-neutral-300 lg:col-span-8">
          {links.map((link) => {
            const plan = PLANS.find((item) => item.path === link.href);
            return (
              <li key={link.href} className="border-b border-neutral-300">
                <Link href={link.href} className="flex items-baseline justify-between gap-6 py-4 hover:text-primary">
                  <span className="display text-2xl">{link.label}</span>
                  <span className="text-right font-medium">{plan ? priceLabel(plan) : "Free, by appointment"}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
