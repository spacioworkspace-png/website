import { GoogleRatingLine } from "@/components/GoogleRatingLine";

type PageIntroProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  rating?: boolean;
  children?: React.ReactNode;
};

/** Opening of an inner page: phrase, headline, one paragraph and the actions. */
export function PageIntro({ eyebrow, title, text, rating = true, children }: PageIntroProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      {eyebrow ? <p className="badge-premium">{eyebrow}</p> : null}
      <h1 className="mt-3 max-w-4xl text-4xl text-neutral-900 md:text-6xl">{title}</h1>
      {text ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-700">{text}</p> : null}
      {children ? <div className="mt-6 flex flex-wrap gap-3">{children}</div> : null}
      {rating ? <GoogleRatingLine className="mt-5" /> : null}
    </section>
  );
}
