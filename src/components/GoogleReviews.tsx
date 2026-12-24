"use client";

import { useEffect, useRef, useState } from "react";
import type { ReviewsResponse, SiteReview } from "@/app/api/reviews/route";
import { MAPS_URL } from "@/lib/site";
import { GOOGLE_RATING } from "@/lib/google-rating";

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="text-lg leading-none tracking-wide">
      <span className="text-amber-500" aria-hidden="true">
        {"★".repeat(rating)}
      </span>
      <span className="text-neutral-300" aria-hidden="true">
        {"★".repeat(5 - rating)}
      </span>
    </span>
  );
}

function ReviewCard({ review }: { review: SiteReview }) {
  const [open, setOpen] = useState(false);
  const isLong = review.text.length > 260;

  return (
    <article className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6">
      <div className="flex items-center gap-3">
        {review.authorPhoto ? (
          // Google asks for the reviewer's photo to be shown from its own URL, not copied.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={review.authorPhoto}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-11 w-11 shrink-0 rounded-full"
          />
        ) : null}
        <div className="min-w-0">
          {review.authorUrl ? (
            <a
              href={review.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate font-semibold text-neutral-900 hover:underline"
            >
              {review.author}
            </a>
          ) : (
            <p className="truncate font-semibold text-neutral-900">{review.author}</p>
          )}
          <p className="text-sm text-neutral-600">{review.when}</p>
        </div>
      </div>

      <div className="mt-4">
        <Stars rating={review.rating} />
      </div>

      {review.text ? (
        <p
          className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-neutral-700 ${
            isLong && !open ? "line-clamp-6" : ""
          }`}
        >
          {review.text}
        </p>
      ) : null}
      {isLong ? (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-2 self-start text-sm font-semibold text-neutral-900 underline"
        >
          {open ? "Show less" : "Read full review"}
        </button>
      ) : null}
      {review.translated ? <p className="mt-2 text-xs text-neutral-600">Translated by Google</p> : null}

      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-xs text-neutral-600">
        {review.reviewUrl ? (
          <a href={review.reviewUrl} target="_blank" rel="noopener noreferrer" className="underline">
            View on <span translate="no">Google Maps</span>
          </a>
        ) : null}
        {review.reportUrl ? (
          <a href={review.reportUrl} target="_blank" rel="noopener noreferrer" className="underline">
            Report
          </a>
        ) : null}
      </div>
    </article>
  );
}

/** Live reviews from the Google Business Profile, fetched only when the section is about to be seen. */
export function GoogleReviews({ headingLevel: Heading = "h1" }: { headingLevel?: "h1" | "h2" }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [data, setData] = useState<ReviewsResponse | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetch("/api/reviews")
          .then((res) => (res.ok ? (res.json() as Promise<ReviewsResponse>) : null))
          .then(setData)
          .catch(() => setData(null))
          .finally(() => setLoaded(true));
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reviews = data?.reviews ?? [];
  const mapsUrl = data?.mapsUrl ?? MAPS_URL;

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-16 md:py-20">
      <div className="mb-10 text-center">
        <Heading className="text-3xl font-bold text-neutral-900 sm:text-4xl md:text-5xl">
          Reviews of Spacio Workspace
        </Heading>
        {data?.rating && data.total ? (
          <p className="mt-4 text-lg text-neutral-900">
            <strong>{data.rating.toFixed(1)} out of 5</strong> from {data.total} reviews on{" "}
            <span translate="no">Google Maps</span>
          </p>
        ) : (
          <p className="mt-4 text-lg text-neutral-900">
            <strong>{GOOGLE_RATING.score} out of 5</strong> from {GOOGLE_RATING.reviews} reviews on{" "}
            <span translate="no">Google Maps</span>
          </p>
        )}
      </div>

      {!loaded ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-64 rounded-2xl border border-neutral-200 bg-neutral-50" />
          ))}
        </div>
      ) : reviews.length ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-neutral-600">
            These are the reviews Google rates most relevant, in Google’s order. Google does not verify reviews, but
            checks for and removes fake content when it is identified.
          </p>
        </>
      ) : null}

      <p className="mt-8 text-center">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
        >
          {data?.total ? `Read all ${data.total} reviews on Google Maps` : `Read all ${GOOGLE_RATING.reviews} reviews on Google Maps`}
        </a>
      </p>
    </section>
  );
}
