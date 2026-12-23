import { NextResponse } from "next/server";

/** Spacio Workspace on Google Maps. Place IDs are public and may be stored. */
const PLACE_ID = process.env.GOOGLE_PLACE_ID || "ChIJMX_r2wIVrjsRK_wFK5cXUi0";
const FIELDS = "rating,userRatingCount,googleMapsUri,reviews";

type GoogleReview = {
  name: string;
  rating: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  googleMapsUri?: string;
  flagContentUri?: string;
};

export type SiteReview = {
  id: string;
  rating: number;
  when: string;
  text: string;
  translated: boolean;
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  reviewUrl?: string;
  reportUrl?: string;
};

export type ReviewsResponse = {
  reviews: SiteReview[];
  rating: number | null;
  total: number | null;
  mapsUrl: string | null;
};

const EMPTY: ReviewsResponse = { reviews: [], rating: null, total: null, mapsUrl: null };
// Google's terms do not allow review content to be stored or cached.
const NO_STORE = { headers: { "Cache-Control": "no-store" } };

export const dynamic = "force-dynamic";

export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return NextResponse.json(EMPTY, NO_STORE);

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Google Places reviews failed:", res.status, await res.text());
      return NextResponse.json(EMPTY, NO_STORE);
    }

    const place = await res.json();
    // Every review Google returns is shown, in Google's order. Do not filter by rating.
    const reviews: SiteReview[] = ((place.reviews ?? []) as GoogleReview[]).map((review) => {
      const text = review.text?.text ?? review.originalText?.text ?? "";
      return {
        id: review.name,
        rating: review.rating,
        when: review.relativePublishTimeDescription ?? "",
        text,
        translated: Boolean(review.originalText?.text && review.originalText.text !== text),
        author: review.authorAttribution?.displayName ?? "Google user",
        authorUrl: review.authorAttribution?.uri,
        authorPhoto: review.authorAttribution?.photoUri,
        reviewUrl: review.googleMapsUri,
        reportUrl: review.flagContentUri,
      };
    });

    const body: ReviewsResponse = {
      reviews,
      rating: place.rating ?? null,
      total: place.userRatingCount ?? null,
      mapsUrl: place.googleMapsUri ?? null,
    };
    return NextResponse.json(body, NO_STORE);
  } catch (error) {
    console.error("Google Places reviews failed:", error);
    return NextResponse.json(EMPTY, NO_STORE);
  }
}
