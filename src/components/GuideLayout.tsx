import Link from "next/link";
import { whatsappUrl } from "@/lib/site";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  link?: { href: string; label: string };
};

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: GuideSection[];
  whatsappMessage: string;
  related: { href: string; label: string }[];
};

/** Plain, server-rendered guide page. Content must only use facts already published on the site. */
export function GuideLayout({ eyebrow, title, intro, sections, whatsappMessage, related }: Props) {
  return (
    <div className="bg-white min-h-screen">
      <article className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <span className="badge-premium mb-4 inline-block">{eyebrow}</span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">{title}</h1>
        <p className="mt-5 text-lg text-neutral-700 leading-relaxed">{intro}</p>

        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-2xl font-bold text-neutral-900">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-3 text-neutral-700 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 space-y-2 text-neutral-700 leading-relaxed list-disc pl-5">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {section.link && (
              <p className="mt-4">
                <Link href={section.link.href} className="font-semibold text-primary hover:underline">
                  {section.link.label} →
                </Link>
              </p>
            )}
          </section>
        ))}

        <section className="mt-12 rounded-3xl border border-primary/15 bg-orange-50/50 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-neutral-900">Talk to the team</h2>
          <p className="mt-3 text-neutral-700 leading-relaxed">
            Rates and availability are shared on enquiry. Message us on WhatsApp or book a free tour of the
            Basavanagudi centre.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white"
            >
              WhatsApp Us
            </a>
            <Link
              href="/book-tour"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-primary/30 px-5 text-sm font-semibold text-primary"
            >
              Book a Free Tour
            </Link>
          </div>
        </section>

        <nav aria-label="Related pages" className="mt-10">
          <h2 className="text-lg font-bold text-neutral-900">Related</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="font-semibold text-primary hover:underline">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </div>
  );
}
