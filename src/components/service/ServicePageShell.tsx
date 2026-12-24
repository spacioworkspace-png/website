import Image from "next/image";
import Link from "next/link";
import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { EnquirySection } from "@/components/EnquirySection";
import { GoogleRatingLine } from "@/components/GoogleRatingLine";
import { PlanSeo } from "@/components/PlanSeo";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { QuoteCard } from "@/components/QuoteCard";
import { getQuote } from "@/lib/google-quotes";
import { getPlan, priceLabel } from "@/lib/site";

type ServicePageShellProps = {
  planId: string;
  /** Plain search phrase shown above the headline */
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  heroImageAlt: string;
  trackingLocation: string;
  whatsappMessage: string;
  /** Main button. Opens the enquiry form, or WhatsApp when `mainOnWhatsApp` is set. */
  main: string;
  mainOnWhatsApp?: boolean;
  second?: { href: string; label: string };
  /** Sizes or variants of the same product, shown above the headline */
  selector?: { href: string; label: string; current?: boolean }[];
  bodyTitle: string;
  body: string[];
  included: string[];
  steps?: { title: string; items: string[] };
  note?: { title: string; text: string };
  quoteId: string;
  form: { heading: string; text: string; need: string; hint?: string };
  related: { href: string; label: string }[];
  children?: React.ReactNode;
};

export function ServicePageShell({
  planId,
  eyebrow,
  title,
  lead,
  heroImage,
  heroImageAlt,
  trackingLocation,
  whatsappMessage,
  main,
  mainOnWhatsApp = false,
  second,
  selector,
  bodyTitle,
  body,
  included,
  steps,
  note,
  quoteId,
  form,
  related,
  children,
}: ServicePageShellProps) {
  const plan = getPlan(planId);
  const quote = getQuote(quoteId);

  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div>
          {selector ? (
            <nav aria-label="Cabin size" className="mb-6 flex flex-wrap gap-2">
              {selector.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded-xl border px-4 text-sm font-semibold ${
                    item.current ? "border-primary bg-primary text-white" : "border-neutral-300 text-neutral-900 hover:border-primary"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : null}
          <p className="badge-premium">{eyebrow}</p>
          <h1 className="mt-3 text-4xl text-neutral-900 md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-700">{lead}</p>
          {plan ? <p className="mt-5 text-2xl font-semibold text-neutral-900">{priceLabel(plan)}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {mainOnWhatsApp ? (
              <WhatsAppLink location={trackingLocation} message={whatsappMessage} variant="inherit" className="btn-main">
                {main}
              </WhatsAppLink>
            ) : (
              <a href="#enquire" className="btn-main">
                {main}
              </a>
            )}
            {second ? (
              <Link href={second.href} className="btn-line">
                {second.label}
              </Link>
            ) : (
              <CallLink location={trackingLocation} variant="inherit" className="btn-line" />
            )}
          </div>
          <GoogleRatingLine className="mt-5" />
        </div>
        <div className="photo relative aspect-[4/3] overflow-hidden bg-neutral-100 lg:aspect-[5/4]">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            className="object-cover"
            priority
            quality={68}
            sizes="(max-width: 1023px) 100vw, 46vw"
          />
        </div>
      </section>

      <section className="bg-neutral-50 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-3xl text-neutral-900 md:text-4xl">{bodyTitle}</h2>
            {body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-700">
                {paragraph}
              </p>
            ))}
            {steps ? (
              <>
                <h3 className="mt-8 text-xl font-semibold text-neutral-900">{steps.title}</h3>
                <ol className="mt-3 max-w-2xl list-decimal space-y-2 pl-5 text-neutral-700">
                  {steps.items.map((step) => (
                    <li key={step} className="pl-1 leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            {note ? (
              <p className="mt-6 max-w-2xl leading-relaxed text-neutral-700">
                <strong className="text-neutral-900">{note.title}</strong> {note.text}
              </p>
            ) : null}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-neutral-900">What you get</h3>
            <ul className="mt-3 text-neutral-800">
              {included.map((item) => (
                <li key={item} className="border-t border-neutral-300 py-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {children}

      {quote ? (
        <section className="mx-auto max-w-4xl px-4 py-14 md:py-20" aria-label="What a member says">
          <QuoteCard quote={quote} />
        </section>
      ) : null}

      <PlanVideoSection planId={planId} />

      <PlanSeo planId={planId} />

      <nav aria-label="Other plans" className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 px-4 pb-14 text-neutral-900">
        <span className="font-semibold">Also here:</span>
        {related.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-[44px] items-center underline decoration-primary decoration-2 underline-offset-4"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/pricing"
          className="inline-flex min-h-[44px] items-center underline decoration-primary decoration-2 underline-offset-4"
        >
          Compare prices
        </Link>
      </nav>

      <EnquirySection
        {...form}
        button={main}
        trackingLocation={trackingLocation}
        whatsappMessage={whatsappMessage}
      />
    </div>
  );
}
