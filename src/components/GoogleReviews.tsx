"use client";

import { useEffect, useRef, useState } from "react";
import type { ReviewsResponse, SiteReview } from "@/app/api/reviews/route";
import { QuoteCard } from "@/components/QuoteCard";
import { GOOGLE_QUOTES } from "@/lib/google-quotes";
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
          .catch(() => setData(null));
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const reviews = data?.reviews ?? [];
  const mapsUrl = data?.mapsUrl ?? MAPS_URL;
  const score = data?.rating ? data.rating.toFixed(1) : GOOGLE_RATING.score;
  const total = data?.total ?? GOOGLE_RATING.reviews;

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-14 md:py-20">
      <Heading className="text-4xl text-neutral-900 md:text-5xl">
        {score} stars from {total} Google reviews
      </Heading>
      <p className="mt-4 max-w-2xl text-lg text-neutral-700">
        We did not write these. Read them all on Google, including the critical ones.
      </p>

      {reviews.length ? (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-neutral-600">
            These are the reviews Google rates most relevant, in Google’s order. Google does not verify reviews, but
            checks for and removes fake content when it is identified.
          </p>
        </>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {GOOGLE_QUOTES.slice(0, 3).map((quote) => (
            <QuoteCard key={quote.id} quote={quote} />
          ))}
        </div>
      )}

      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-line mt-8">
        Read every review on Google
      </a>
    </section>
  );
}
