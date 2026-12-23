"use client";

import Link from "next/link";
import { LazyPosterVideo } from "@/components/LazyPosterVideo";
import type { CustomerTestimonial } from "@/lib/testimonials";

type CustomerTestimonialVideoProps = {
  testimonial: CustomerTestimonial;
  /** Portrait member videos — default true */
  portrait?: boolean;
  preload?: "none" | "metadata";
  showExploreLink?: boolean;
  showStoryHeading?: boolean;
  /** "dark" on aubergine panels */
  tone?: "light" | "dark";
};

export function CustomerTestimonialVideo({
  testimonial,
  portrait = true,
  preload = "none",
  showExploreLink = true,
  showStoryHeading = true,
  tone = "light",
}: CustomerTestimonialVideoProps) {
  const videoId = `testimonial-${testimonial.id}`;
  const titleId = `${videoId}-title`;
  const summaryId = `${videoId}-summary`;
  const transcriptId = `${videoId}-transcript`;

  const byline = [testimonial.name, testimonial.company].filter(Boolean).join(" — ");

  return (
    <article
      id={videoId}
      aria-labelledby={titleId}
      className="scroll-mt-24"
    >
      {showStoryHeading ? (
        <header className="mb-4">
          <h3 className="text-lg font-semibold">Member story</h3>
          {byline ? (
            <p className="mt-1 text-base font-semibold text-neutral-900">{byline}</p>
          ) : null}
          {testimonial.role ? (
            <p className="text-sm text-neutral-600">{testimonial.role}</p>
          ) : null}
          <p id={summaryId} className="mt-3 text-sm text-neutral-700 leading-relaxed">
            {testimonial.summary}
          </p>
        </header>
      ) : null}

      <figure className="w-full">
        <div
          className={`relative w-full overflow-hidden bg-neutral-950 ${
            portrait ? "max-w-sm aspect-[4/5]" : "aspect-video"
          }`}
        >
          <LazyPosterVideo
            className="h-full w-full object-cover"
            controls
            playsInline
            preload={preload}
            poster={testimonial.poster}
            aria-labelledby={titleId}
            aria-describedby={summaryId}
          >
            <source src={testimonial.videoSrc} type="video/mp4" />
            <track
              kind="captions"
              srcLang="en"
              label="English captions"
              src={
                testimonial.id === "private-cabin-member"
                  ? "/captions/testimonial-private-cabin-en.vtt"
                  : "/captions/testimonial-team-en.vtt"
              }
            />
            <p className="p-4 text-sm text-white">
              Your browser does not support embedded video.{" "}
              <a href={testimonial.videoSrc} className="underline">
                Open the testimonial video
              </a>
              .
            </p>
          </LazyPosterVideo>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs font-medium text-white">
            {testimonial.durationLabel}
          </span>
        </div>

        <figcaption className="mt-4">
          <p id={titleId} className="font-semibold">
            {testimonial.title}
          </p>
          <p
            id={showStoryHeading ? undefined : summaryId}
            className={`mt-1 text-[0.9375rem] leading-relaxed ${tone === "dark" ? "text-white/75" : "text-neutral-600"}`}
          >
            {testimonial.description}
          </p>

          <details className="mt-3">
            <summary className="inline-flex cursor-pointer items-center text-link">Read transcript</summary>
            <p
              id={transcriptId}
              className={`mt-3 whitespace-pre-wrap text-[0.9375rem] leading-relaxed ${
                tone === "dark" ? "text-white/85" : "text-neutral-700"
              }`}
            >
              {testimonial.transcript}
            </p>
          </details>

          {showExploreLink ? (
            <Link href={testimonial.exploreLink.href} className="text-link mt-3 inline-block">
              {testimonial.exploreLink.label}
            </Link>
          ) : null}
        </figcaption>
      </figure>
    </article>
  );
}
