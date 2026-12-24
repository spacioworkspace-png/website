"use client";

import { CustomerTestimonialVideo } from "@/components/CustomerTestimonialVideo";
import { TestimonialVideoJsonLd } from "@/components/TestimonialVideoJsonLd";
import { CUSTOMER_TESTIMONIALS } from "@/lib/testimonials";

type MemberTestimonialsSectionProps = {
  pagePath?: string;
  /** Show only testimonials relevant to a plan page */
  planId?: string;
  /** Show specific testimonials by id */
  testimonialIds?: string[];
  className?: string;
};

export function MemberTestimonialsSection({
  pagePath = "/",
  planId,
  testimonialIds,
  className = "",
}: MemberTestimonialsSectionProps) {
  const testimonials = testimonialIds
    ? CUSTOMER_TESTIMONIALS.filter((item) => testimonialIds.includes(item.id))
    : planId
      ? CUSTOMER_TESTIMONIALS.filter((item) => item.relatedPlanIds.includes(planId))
      : CUSTOMER_TESTIMONIALS;

  if (testimonials.length === 0) return null;

  const headingId = planId ? `member-testimonials-${planId}` : "member-testimonials";

  return (
    <section
      aria-labelledby={headingId}
      className={`scroll-mt-24 border-y border-neutral-100 bg-neutral-50 py-14 md:py-20 ${className}`}
    >
      <TestimonialVideoJsonLd testimonials={testimonials} pagePath={pagePath} />

      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 max-w-3xl">
          <h2 id={headingId} className="text-3xl text-neutral-900 md:text-4xl">
            Two members, in their own words
          </h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">
            Filmed at the centre, with captions and full transcripts.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="card-premium rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6"
            >
              <CustomerTestimonialVideo testimonial={testimonial} preload="none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
