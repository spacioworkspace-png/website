import Link from "next/link";
import { GOOGLE_RATING } from "@/lib/google-rating";

/** One line of proof beside a page's main buttons. Links to the reviews page. */
export function GoogleRatingLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-base text-neutral-700 ${className}`}>
      <span className="text-amber-500" aria-hidden="true">
        ★
      </span>{" "}
      <Link href="/reviews" className="underline underline-offset-4 hover:text-primary">
        <strong className="text-neutral-900">{GOOGLE_RATING.score} out of 5</strong> on Google, from{" "}
        {GOOGLE_RATING.reviews} reviews
      </Link>
    </p>
  );
}
