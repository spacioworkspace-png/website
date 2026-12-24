import Link from "next/link";
import { WorkspaceVideoTour } from "@/components/WorkspaceVideoTour";
import { OVERVIEW_VIDEO_TOUR, getPlan } from "@/lib/site";

type PlanVideoSectionProps = {
  /** Plan id from site.ts. Omit for the centre tour. */
  planId?: string;
  className?: string;
};

export function PlanVideoSection({ planId, className = "" }: PlanVideoSectionProps) {
  const plan = planId ? getPlan(planId) : undefined;
  // Some plans have no film of their own, so they show the centre tour under its real name.
  const own = plan && plan.videoTour !== OVERVIEW_VIDEO_TOUR.src ? plan : undefined;
  const video = own
    ? {
        id: `video-tour-${own.id}`,
        src: own.videoTour,
        poster: own.image,
        title: `${own.name} video tour`,
        description: `The ${own.name.toLowerCase()} at Spacio Workspace, Basavanagudi.`,
        meta: own.unitLabel,
      }
    : {
        id: "video-tour-overview",
        src: OVERVIEW_VIDEO_TOUR.src,
        poster: OVERVIEW_VIDEO_TOUR.poster,
        title: OVERVIEW_VIDEO_TOUR.title,
        description: OVERVIEW_VIDEO_TOUR.description,
      };

  return (
    <section
      id="video-tour"
      aria-labelledby={`${video.id}-heading`}
      className={`scroll-mt-24 border-y border-neutral-200 bg-neutral-50 py-14 md:py-20 ${className}`}
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
        <div>
          <h2 id={`${video.id}-heading`} className="text-3xl text-neutral-900 md:text-4xl">
            {own ? `See the ${own.name.toLowerCase()}` : "Walk through the centre"}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-neutral-700">
            Under a minute, filmed here in Basavanagudi. Then come and see it for yourself.
          </p>
          <Link
            href="/book-tour"
            className="mt-3 inline-flex min-h-[44px] items-center font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4"
          >
            Book a private tour
          </Link>
        </div>
        <div id="video-tour-player">
          <WorkspaceVideoTour {...video} />
        </div>
      </div>
    </section>
  );
}
