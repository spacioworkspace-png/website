import Link from "next/link";
import { WorkspaceVideoTour } from "@/components/WorkspaceVideoTour";
import { getAllVideoTours } from "@/lib/site";

/** Every centre and plan video tour, for the gallery page. */
export function VideoTourLibrary() {
  const tours = getAllVideoTours();

  return (
    <section id="video-tours" aria-labelledby="video-tours-heading" className="scroll-mt-24 bg-lilac">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
        <h2 id="video-tours-heading">Walk through on video</h2>
        <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
          Start with the whole centre, then watch the space you have in mind.
        </p>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:mt-14 md:grid-cols-2">
          {tours.map((tour, index) => (
            <article
              key={tour.id}
              id={tour.id === "overview" ? "video-tour" : `video-tour-${tour.id}`}
              className={`scroll-mt-24 ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <WorkspaceVideoTour
                id={`library-video-${tour.id}`}
                src={tour.src}
                poster={tour.poster}
                title={tour.title}
                description={tour.description}
              />
              {"path" in tour && tour.path ? (
                <Link href={tour.path} className="text-link mt-3 inline-block text-primary">
                  Details and price
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
