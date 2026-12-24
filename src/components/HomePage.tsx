import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HomeVideoShowcase } from "@/components/home/HomeVideoShowcase";
import { WhatsAppLink } from "@/components/ContactCtas";
import {
  ADDRESS,
  GALLERY_IMAGES,
  MAPS_URL,
  PLANS,
  SITE_FAQS,
  priceLabel,
} from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const SERVICE_CARDS = [
  {
    title: "Private Cabins",
    href: "/workspaces/solo-cabin",
    image: "/images/solo-cabin-workspace.jpg",
    description:
      "A door that closes and locks. Take the confidential call, bring the client in, spread the team out. For one, three or six people.",
    cta: "Explore Private Cabins",
    message: WA.privateCabin,
    related: [
      { href: "/workspaces/solo-cabin", label: "Solo" },
      { href: "/workspaces/three-seater-cabin", label: "3-seater" },
      { href: "/workspaces/six-seater-cabin", label: "6-seater" },
    ],
  },
  {
    title: "Dedicated Desks",
    href: "/workspaces/dedicated-desks",
    image: "/images/workspace-numbered-cabins.jpg",
    description: "The same seat every morning, with a locker for your things and access at any hour.",
    cta: "Explore Dedicated Desks",
    message: WA.dedicatedDesk,
  },
  {
    title: "Day Pass",
    href: "/workspaces/day-pass",
    image: "/images/workspace-yellow-green-walls.jpg",
    description: "One good working day, 9 AM to 7 PM, with fast internet and no commitment after it.",
    cta: "Enquire About Day Pass",
    message: WA.dayPass,
  },
  {
    title: "Virtual Office",
    href: "/workspaces/virtual-office",
    image: "/images/building-exterior-sree-devi-complex.jpg",
    description: "A Basavanagudi address for your business, with your mail handled and help with the paperwork.",
    cta: "Get Virtual Office Details",
    message: WA.virtualOffice,
  },
  {
    title: "Meeting Rooms",
    href: "/workspaces/meeting-rooms",
    image: "/images/meeting-room-frosted-glass.jpg",
    description: "A private room with a screen, for the meetings a café cannot handle.",
    cta: "Enquire About Meeting Rooms",
    message: WA.meetingRoom,
  },
];

const WHY = [
  {
    title: "Calm you can hear",
    description: "Glass cabins, greenery and quiet. A place you are happy to bring a client to.",
  },
  {
    title: "Open when you are",
    description: "Cabin and desk members come in at any hour, with secure entry and 1 Gbps internet.",
  },
  {
    title: "Prices you can see",
    description: "Desk, cabin, day pass and virtual office prices are all on this page. Start with a ₹200 day pass and move up when you are ready.",
  },
  {
    title: "An address people know",
    description: "On N.A.T. Road near Gandhi Bazaar, Bull Temple and Lalbagh. Easy for clients, close to home.",
  },
];

const gallery = GALLERY_IMAGES.filter((img) => !img.src.includes("og-image")).slice(0, 6);

function cardPrice(href: string) {
  const plan = PLANS.find((p) => p.path === href);
  return plan ? priceLabel(plan) : null;
}

export function HomePage() {
  return (
    <div className="bg-white">
      {/* Brand introduction */}
      <section
        className="mx-auto max-w-7xl px-4 py-14 md:py-20"
        aria-labelledby="brand-intro-heading"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              A more considered way to work
            </p>
            <h2 id="brand-intro-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              Work deserves a better setting.
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Spacio Workspace is a boutique coworking space in Basavanagudi, Bangalore. It has private cabins, dedicated desks, day passes, meeting rooms and a virtual office, all without a long commercial lease.
            </p>
            <p className="mt-3 text-neutral-600 leading-relaxed">
              Founders, consultants, CAs and small teams work here because home is too loud and a rented office is too much. Come and see it before you decide. The tour is free.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline"
            >
              Discover more about Spacio →
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
            <Image
              src="/images/workspace-yellow-green-walls.jpg"
              alt="Interior workspace at Spacio Workspace, Basavanagudi"
              fill
              className="object-cover"
              sizes="(max-width: 1023px) 100vw, 50vw"
              loading="lazy"
              quality={65}
            />
          </div>
        </div>
      </section>

      {/* Workspace collection */}
      <section id="explore" className="cv-auto border-t border-neutral-100 bg-neutral-50/60" aria-labelledby="explore-heading">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Workspaces</p>
            <h2 id="explore-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              Five ways to work here
            </h2>
            <p className="mt-3 text-neutral-600">
              Take a cabin for the month, a desk of your own, or a seat for today. Every price we can publish is on this page.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white"
              >
                <div className="relative aspect-[4/3] bg-neutral-100">
                  <Image
                    src={card.image}
                    alt={`${card.title} at Spacio Workspace Basavanagudi`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  quality={65}
                />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-xl font-bold text-neutral-900">
                  <Link href={card.href} className="hover:text-primary transition-colors">
                    {card.title}
                  </Link>
                </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed flex-1">{card.description}</p>
                  <p className="mt-3 font-bold text-neutral-900">{cardPrice(card.href)}</p>
                  {"related" in card && card.related ? (
                    <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-neutral-500">
                      {card.related.map((r) => (
                        <Link key={r.href} href={r.href} className="font-medium text-primary hover:underline">
                          {r.label}
                        </Link>
                      ))}
                    </p>
                  ) : null}
                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      href={card.href}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
                    >
                      {card.cta}
                    </Link>
                    <WhatsAppLink
                      location={`home_workspace_${card.title.toLowerCase().replace(/\s+/g, "_")}`}
                      message={card.message}
                      variant="outline"
                      className="!text-sm"
                    >
                      Enquire on WhatsApp
                    </WhatsAppLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Spacio experience */}
      <section className="bg-primary text-white py-14 md:py-20" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70 mb-3">
              The Spacio experience
            </p>
            <h2 id="why-heading" className="text-3xl md:text-4xl font-bold">
              Settled in on the first morning
            </h2>
            <p className="mt-3 text-white/80">
              The internet, meeting rooms and printing are already here. Bring your laptop and start.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item) => (
              <li key={item.title} className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm">
                <CheckCircle2 className="w-5 h-5 mb-3 text-white/90" aria-hidden />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="cv-auto mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="gallery-heading">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Gallery</p>
            <h2 id="gallery-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              The space, as it is
            </h2>
          </div>
          <Link href="/gallery" className="text-sm font-semibold text-primary hover:underline">
            View Gallery →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {gallery.map((img, i) => (
            <div key={`${img.src}-${i}`} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
                loading="lazy"
                quality={65}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Video tour + member stories */}
      <HomeVideoShowcase />

      {/* Social proof */}
      <section className="border-y border-neutral-100 bg-white" aria-labelledby="trust-heading">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h2 id="trust-heading" className="sr-only">
            Member testimonials and Google reviews
          </h2>
          <GoogleReviews headingLevel="h2" />
          <p className="text-center text-sm text-neutral-600 pb-6">
            Watch member videos above, or{" "}
            <Link href="/reviews" className="font-semibold text-primary hover:underline">
              read more reviews
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Location */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="location-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Location</p>
            <h2 id="location-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              A neighbourhood your clients already know
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Spacio Workspace is at Sree Devi Complex on N.A.T. Road in Basavanagudi, close to Gandhi Bazaar. Bull Temple is about five minutes away and Lalbagh about ten. It is an easy base for work across South Bengaluru, including{" "}
              <Link href="/locations/jayanagar" className="font-semibold text-primary hover:underline">
                nearby Jayanagar
              </Link>
              . We run one centre, here in Basavanagudi.
            </p>
            <div className="mt-6 flex gap-3 text-sm text-neutral-700">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
              <div>
                <p className="font-semibold text-neutral-900">{ADDRESS.line}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold text-primary hover:underline"
                >
                  Get Directions
                </a>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/locations/basavanagudi"
                className="rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary min-h-[44px] inline-flex items-center"
              >
                Directions & transit
              </Link>
              <WhatsAppLink location="home_location_whatsapp" message={WA.tour} variant="primary">
                Plan a visit on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
            <iframe
              className="aspect-video w-full min-h-[280px]"
              loading="lazy"
              title="Map of Spacio Workspace, Basavanagudi"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Spacio%20Workspace%20Basavanagudi%20Sree%20Devi%20Complex&output=embed"
            />
          </div>
        </div>
      </section>

      <FaqSection items={SITE_FAQS} title="Questions people ask about Spacio" />

      {/* Final conversion */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:pb-24">
        <div className="rounded-3xl bg-primary px-6 py-12 md:px-12 md:py-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Sit in the chair before you decide
          </h2>
          <p className="mt-4 text-white/85 max-w-xl mx-auto">
            A private tour is free and takes 15 to 20 minutes. See the cabins that are open, ask about price and terms, then take your time.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
            <Link
              href="/book-tour"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white px-6 py-3 font-semibold text-primary hover:bg-white/90"
            >
              Book a private tour
            </Link>
            <WhatsAppLink
              location="home_final_whatsapp"
              message={WA.general}
              variant="inherit"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#25D366] px-6 py-3 font-semibold text-white hover:bg-[#1ebe57]"
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
