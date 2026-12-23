import { WorkspaceVideoTour } from "@/components/WorkspaceVideoTour";
import { CustomerTestimonialVideo } from "@/components/CustomerTestimonialVideo";
import { TestimonialVideoJsonLd } from "@/components/TestimonialVideoJsonLd";
import { OVERVIEW_VIDEO_TOUR } from "@/lib/site";
import { CUSTOMER_TESTIMONIALS } from "@/lib/testimonials";

export function HomeVideoShowcase() {
  return (
    <section id="video-experience" aria-labelledby="video-experience-heading" className="etched scroll-mt-24">
      <TestimonialVideoJsonLd testimonials={CUSTOMER_TESTIMONIALS} pagePath="/" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
        <h2 id="video-experience-heading" className="sr-only">
          What members say about Spacio Workspace
        </h2>
        {/* Word for word from the member's video; the full transcript is under the video. */}
        <figure>
          <blockquote className="display max-w-[24ch] text-[clamp(2rem,1.2rem+3.2vw,3.75rem)] leading-[1.12]">
            “Very cool and calm atmosphere, I think most of them like working here.”
          </blockquote>
          <figcaption className="mt-6 text-white/75">
            A member whose team has worked at Spacio for about a year and a half
          </figcaption>
        </figure>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:gap-10">
          <div className="md:col-span-2 lg:col-span-1">
            <WorkspaceVideoTour
              id="home-overview-tour"
              src={OVERVIEW_VIDEO_TOUR.src}
              poster={OVERVIEW_VIDEO_TOUR.poster}
              title={OVERVIEW_VIDEO_TOUR.title}
              description={OVERVIEW_VIDEO_TOUR.description}
              tone="dark"
            />
          </div>
          {[...CUSTOMER_TESTIMONIALS].reverse().map((testimonial) => (
            <CustomerTestimonialVideo
              key={testimonial.id}
              testimonial={testimonial}
              preload="none"
              showStoryHeading={false}
              tone="dark"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
