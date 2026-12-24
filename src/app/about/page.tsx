import Image from "next/image";
import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import { PageIntro } from "@/components/PageIntro";
import { QuoteCard } from "@/components/QuoteCard";
import { getQuote } from "@/lib/google-quotes";
import { WA } from "@/lib/whatsapp-messages";

export default function AboutPage() {
  const quote = getQuote("people");

  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="About Spacio Workspace, Basavanagudi"
        title="An independent workspace, run by people you will know by name"
        text="Spacio is one coworking space in one neighbourhood. We are on N.A.T. Road in Basavanagudi, close to Gandhi Bazaar, and we do not run a chain."
      >
        <Link href="/book-tour" className="btn-main">
          Come and meet us
        </Link>
        <Link href="/gallery" className="btn-line">
          See the space
        </Link>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4">
        <div className="photo relative aspect-[4/3] overflow-hidden bg-neutral-100 md:aspect-[21/9]">
          <Image
            src="/images/office-corridor-glass-partitions.jpg"
            alt="Corridor of glass-walled cabins under a lit wooden ceiling"
            fill
            priority
            quality={68}
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:py-20 lg:grid-cols-2 lg:gap-20">
        <div className="space-y-4 text-lg leading-relaxed text-neutral-700">
          <h2 className="text-3xl text-neutral-900 md:text-4xl">Who works here</h2>
          <p>
            Founders, consultants, chartered accountants and small teams work here. They come because home is too loud and
            a full office lease is too much.
          </p>
          <p>
            Members often mention two things in their Google reviews: how calm the place is, and how quickly the team
            helps. We work to keep both true.
          </p>
          <p>
            When you call or WhatsApp +91 70227 80310, you speak to the people who look after the building you will work
            in.
          </p>
        </div>
        {quote ? <QuoteCard quote={quote} /> : null}
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="photo relative aspect-[4/3] overflow-hidden bg-neutral-100">
            <Image
              src="/images/water-fountain-ganesha-green-wall.jpg"
              alt="Water feature with a Ganesha idol against a green wall"
              fill
              className="object-cover"
              sizes="(max-width: 1023px) 100vw, 50vw"
              quality={68}
            />
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-neutral-700">
            <h2 className="text-3xl text-neutral-900 md:text-4xl">Planned with care</h2>
            <p>
              The centre follows Vastu principles, with running water and greenery at its heart. Whatever you believe, it
              is a gentle thing to walk past on the way to your desk.
            </p>
            <p>
              Basavanagudi is one of Bangalore’s oldest neighbourhoods. The flower sellers and coffee of Gandhi Bazaar are
              close by, and for much of South Bengaluru it is close to home.
            </p>
            <Link
              href="/locations/basavanagudi"
              className="inline-flex min-h-[44px] items-center font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4"
            >
              Find us in Basavanagudi
            </Link>
          </div>
        </div>
      </section>

      <EnquirySection
        heading="Come and meet us"
        text="Tell us what you are looking for, or just ask when a good time to visit would be."
        button="Send my enquiry"
        trackingLocation="about-mission"
        whatsappMessage={WA.tour}
      />
    </div>
  );
}
