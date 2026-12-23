import { Metadata } from "next";
import { BookTourForm } from "@/components/BookTourForm";
import { FaqSection } from "@/components/FaqSection";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { howToTourJsonLd } from "@/lib/schema";
import { SITE_FAQS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Book a Free Coworking Tour in Basavanagudi | Spacio",
  description:
    "Book a free tour of office space in Basavanagudi. See private cabins, dedicated desks and meeting rooms at Spacio Workspace, near Bull Temple and Lalbagh.",
  path: "/book-tour",
  keywords: [...SEO_KEYWORDS.location, "book coworking tour Basavanagudi"],
});

export default function BookTourPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:pt-10">
        <h1 className="max-w-[16ch]">Book a free tour in Basavanagudi</h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-neutral-700">
          Pick a day and a time. We will show you the private cabins, dedicated desks and meeting rooms, and leave you
          to imagine your things on the desk.
        </p>
        <BookTourForm />
      </section>
      <PublicTransportSection />
      <PlanVideoSection showAllTours />
      <JsonLd data={howToTourJsonLd()} />
      <FaqSection items={[SITE_FAQS[8], SITE_FAQS[0], SITE_FAQS[10]]} title="Before you visit" />
    </div>
  );
}
