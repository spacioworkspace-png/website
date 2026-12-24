import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ADDRESS, MAPS_URL } from "@/lib/site";

type EnquirySectionProps = {
  heading: string;
  text: string;
  button: string;
  need?: string;
  hint?: string;
  /** Prefix for call, WhatsApp and form tracking. */
  trackingLocation: string;
  whatsappMessage: string;
};

/** Closing section of a page: the form, with every other way to reach the centre beside it. */
export function EnquirySection({ heading, text, button, need, hint, trackingLocation, whatsappMessage }: EnquirySectionProps) {
  return (
    <section id="enquire" className="scroll-mt-20 bg-[var(--orange-soft)] py-14 text-neutral-900 md:py-20" aria-labelledby="enquire-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="enquire-heading" className="text-3xl md:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-neutral-700">{text}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
            <CallLink location={`${trackingLocation}-centre-call`} variant="inherit" className="font-semibold text-neutral-900 hover:underline" />
            <WhatsAppLink
              location={`${trackingLocation}-form-whatsapp`}
              message={whatsappMessage}
              variant="inherit"
              className="font-semibold text-neutral-900 hover:underline"
            >
              WhatsApp us
            </WhatsAppLink>
          </div>
          <address className="mt-6 border-t border-neutral-300 pt-6 not-italic leading-relaxed text-neutral-700">
            {ADDRESS.street}
            <br />
            {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
            <br />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center underline underline-offset-4"
            >
              Get directions
            </a>
          </address>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8">
          <EnquiryForm source={`${trackingLocation}-form`} need={need} button={button} hint={hint} />
        </div>
      </div>
    </section>
  );
}
