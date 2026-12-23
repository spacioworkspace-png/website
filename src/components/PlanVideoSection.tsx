import Link from "next/link";
import { WorkspaceVideoTour } from "@/components/WorkspaceVideoTour";
import { OVERVIEW_VIDEO_TOUR, PLANS, getPlan } from "@/lib/site";

type PlanVideoSectionProps = {
  /** Plan id from site.ts; omit for the centre overview tour */
  planId?: string;
  /** Show links to every other tour */
  showAllTours?: boolean;
  className?: string;
};

export function PlanVideoSection({ planId, showAllTours = false, className = "" }: PlanVideoSectionProps) {
  const plan = planId ? getPlan(planId) : null;
  const video = plan
    ? {
        id: `video-tour-${plan.id}`,
        src: plan.videoTour,
        poster: plan.image,
        title: `${plan.name} video tour`,
        description: `See the ${plan.name.toLowerCase()} at Spacio Workspace, Basavanagudi before you visit or book.`,
      }
    : {
        id: "video-tour-overview",
        src: OVERVIEW_VIDEO_TOUR.src,
        poster: OVERVIEW_VIDEO_TOUR.poster,
        title: OVERVIEW_VIDEO_TOUR.title,
        description: OVERVIEW_VIDEO_TOUR.description,
      };

  const otherTours = planId ? PLANS.filter((p) => p.id !== planId) : PLANS;

  return (
    <section
      id="video-tour"
      aria-labelledby={`${video.id}-heading`}
      className={`scroll-mt-24 border-t border-neutral-200 ${className}`}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 id={`${video.id}-heading`}>{plan ? `Watch the ${plan.name.toLowerCase()} tour` : "See the centre on video"}</h2>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-neutral-700">
            Under a minute, filmed at our Basavanagudi centre. When you want to feel the room for yourself,{" "}
            <Link href="/book-tour" className="text-link text-primary">
              book a tour
            </Link>
            .
          </p>
          {(showAllTours || !planId) && otherTours.length > 0 ? (
            <>
              <h3 className="mt-8 font-semibold">{plan ? "Other video tours" : "Video tours by plan"}</h3>
              <ul className="mt-2 columns-2 gap-6">
                {planId ? (
                  <li>
                    <Link href="/gallery#video-tours" className="inline-block py-1.5 text-primary hover:underline">
                      Whole centre
                    </Link>
                  </li>
                ) : null}
                {otherTours.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={`${item.path}#video-tour`}
                      className="inline-block py-1.5 text-primary hover:underline"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
        <div id="video-tour-player" className="lg:col-span-8">
          <WorkspaceVideoTour {...video} />
        </div>
      </div>
    </section>
  );
}
