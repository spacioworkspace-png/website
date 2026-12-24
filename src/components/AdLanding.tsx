import Image from "next/image";
import { ContactCtaPair } from "@/components/ContactCtas";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GoogleRatingLine } from "@/components/GoogleRatingLine";
import { QuoteCard } from "@/components/QuoteCard";
import { getQuote } from "@/lib/google-quotes";

type AdLandingProps = {
  /** Keep close to the ad's own words. */
  title: string;
  lead: string;
  price: string;
  image: string;
  imageAlt: string;
  points: string[];
  note?: string;
  button: string;
  need?: string;
  hint?: string;
  quoteId: string;
  /** Tracking prefix, for example "day-pass-bangalore". */
  location: string;
  whatsappMessage: string;
  children?: React.ReactNode;
};

/** One Google Ads landing page: the offer and the form together, with nothing leading away. */
export function AdLanding({
  title,
  lead,
  price,
  image,
  imageAlt,
  points,
  note,
  button,
  need,
  hint,
  quoteId,
  location,
  whatsappMessage,
  children,
}: AdLandingProps) {
  const quote = getQuote(quoteId);

  return (
    <div className="bg-white">
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <h1 className="text-4xl text-neutral-900 md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-neutral-700">{lead}</p>
          <p className="mt-4 text-2xl font-semibold text-neutral-900">{price}</p>
          <GoogleRatingLine className="mt-3" />
          <div className="photo relative mt-6 hidden aspect-[16/10] overflow-hidden bg-neutral-100 lg:block">
            <Image src={image} alt={imageAlt} fill priority quality={68} className="object-cover" sizes="50vw" />
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
          <EnquiryForm source={`${location}-form`} form="Ad page" need={need} button={button} hint={hint} />
          <div className="mt-5 border-t border-neutral-200 pt-5">
            <ContactCtaPair
              location={`${location}-hero`}
              whatsappMessage={whatsappMessage}
              whatsappLabel="WhatsApp us"
              callLabel="Call us"
              whatsappVariant="outline"
              callVariant="outline"
            />
          </div>
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-neutral-50 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl text-neutral-900 md:text-4xl">What you get</h2>
            <ul className="mt-5 text-neutral-800">
              {points.map((point) => (
                <li key={point} className="border-t border-neutral-300 py-3">
                  {point}
                </li>
              ))}
            </ul>
            {note ? <p className="mt-4 leading-relaxed text-neutral-700">{note}</p> : null}
          </div>
          {quote ? <QuoteCard quote={quote} /> : null}
        </div>
      </section>
      {children}
    </div>
  );
}
