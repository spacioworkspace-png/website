import { JsonLd } from "./JsonLd";
import { faqJsonLd } from "@/lib/schema";

export function FaqSection({
  items,
  title = "Questions people ask",
}: {
  items: { q: string; a: string }[];
  title?: string;
}) {
  if (!items.length) return null;

  return (
    <section
      className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16"
      aria-labelledby="faq-heading"
    >
      <JsonLd data={faqJsonLd(items)} />
      <h2 id="faq-heading" className="lg:col-span-4">
        {title}
      </h2>
      <div className="border-t border-neutral-300 lg:col-span-8">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-neutral-300">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium hover:text-primary [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="M8 1v14M1 8h14" />
              </svg>
            </summary>
            <p className="max-w-[68ch] pb-6 leading-relaxed text-neutral-700">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
