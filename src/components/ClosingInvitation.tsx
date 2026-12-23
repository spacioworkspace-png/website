import Link from "next/link";
import { CallLink, WhatsAppLink } from "@/components/ContactCtas";

type ClosingInvitationProps = {
  title: string;
  body: string;
  whatsappMessage: string;
  /** Prefix for call and WhatsApp click tracking */
  location: string;
};

/** The last thing on a page: one clear invitation to visit, with call and WhatsApp beside it. */
export function ClosingInvitation({ title, body, whatsappMessage, location }: ClosingInvitationProps) {
  return (
    <section className="etched" aria-labelledby="closing-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
        <h2 id="closing-heading" className="max-w-[16ch] text-[clamp(2.25rem,1.5rem+3vw,4rem)]">
          {title}
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/85">{body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/book-tour" className="btn btn-gold w-full sm:w-auto">
            Book a private tour
          </Link>
          <WhatsAppLink
            message={whatsappMessage}
            location={`${location}_whatsapp`}
            variant="inherit"
            className="btn btn-line-light w-full sm:w-auto"
          >
            Ask on WhatsApp
          </WhatsAppLink>
          <CallLink
            location={`${location}_call`}
            variant="inherit"
            className="w-full px-3 font-semibold text-white/90 hover:text-white sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
