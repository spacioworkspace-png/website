import Link from "next/link";
import { LazyPosterVideo } from "@/components/LazyPosterVideo";

export type VideoTourProps = {
  id?: string;
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Shown under the player — e.g. plan price */
  meta?: string;
  /** "dark" on aubergine panels */
  tone?: "light" | "dark";
};

export function WorkspaceVideoTour({
  id = "workspace-video-tour",
  src,
  poster,
  title,
  description,
  meta,
  tone = "light",
}: VideoTourProps) {
  const titleId = `${id}-title`;
  const descId = `${id}-description`;

  return (
    <figure className="w-full">
      <div className="aspect-video w-full overflow-hidden bg-neutral-950">
        <LazyPosterVideo
          id={id}
          className="h-full w-full object-cover"
          controls
          playsInline
          poster={poster}
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <source src={src} type="video/mp4" />
          <track kind="captions" srcLang="en" label="English captions" src="/captions/workspace-tour-en.vtt" />
          <p className="p-4 text-sm text-white">
            Your browser does not support embedded video.{" "}
            <a href={src} className="underline">
              Open or download the tour video
            </a>{" "}
            or{" "}
            <Link href="/book-tour" className="underline">
              book a free in-person tour
            </Link>
            .
          </p>
        </LazyPosterVideo>
      </div>

      <figcaption className="mt-4">
        <p id={titleId} className="font-semibold">
          {title}
        </p>
        <p
          id={descId}
          className={`mt-1 text-[0.9375rem] leading-relaxed ${tone === "dark" ? "text-white/75" : "text-neutral-600"}`}
        >
          {description}
          {meta ? ` Available as: ${meta}.` : null}
        </p>
      </figcaption>
    </figure>
  );
}
