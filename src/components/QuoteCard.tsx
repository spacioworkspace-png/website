import { MAPS_URL } from "@/lib/site";
import type { GoogleQuote } from "@/lib/google-quotes";

export function QuoteCard({ quote }: { quote: GoogleQuote }) {
  return (
    <figure className="accent-rule flex h-full flex-col pt-6">
      <blockquote className="quote-text text-neutral-900">“{quote.text}”</blockquote>
      <figcaption className="mt-4 text-sm text-neutral-700">
        {quote.author},{" "}
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          Google review
        </a>
      </figcaption>
    </figure>
  );
}
