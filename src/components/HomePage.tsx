import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { CalmIcon, ClockIcon, PinIcon, PriceIcon } from "@/components/MotionIcons";
import { PlayInView } from "@/components/PlayInView";
import { HomeVideoShowcase } from "@/components/home/HomeVideoShowcase";
import { QuietDoor } from "@/components/home/QuietDoor";
import { WorkspaceFinder } from "@/components/home/WorkspaceFinder";
import { WorkspaceChooser } from "@/components/home/WorkspaceChooser";
import { SeasonLights } from "@/components/Season";
import { currentSeason } from "@/lib/season";
import { WhatsAppLink } from "@/components/ContactCtas";
import {
  ADDRESS,
  MAPS_URL,
  BUYING_FAQS,
} from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const WHY = [
  {
    icon: <CalmIcon />,
    title: "Calm you can hear",
    description: "Glass cabins, greenery and quiet. A place you are happy to bring a client to.",
  },
  {
    icon: <PriceIcon />,
    title: "Less than a day pass",
    description: "Your own desk works out at about ₹133 a day over a 30-day month. A day pass is ₹200.",
  },
  {
    icon: <ClockIcon />,
    title: "Open when you are",
    description: "Cabin and desk members come in at any hour, with secure entry and 1 Gbps internet.",
  },
  {
    icon: <PinIcon />,
    title: "An address people know",
    description: "On N.A.T. Road near Gandhi Bazaar, Bull Temple and Lalbagh. Easy for clients, close to home.",
  },
];

const GALLERY_FIRST = [
  "office-corridor-glass-partitions",
  "workspace-orange-screens",
  "solo-cabin-workspace",
  "building-exterior-sree-devi-complex",
  "workspace-numbered-cabins",
  "water-fountain-ganesha-green-wall",
];
const GALLERY_ALT = [
  "Corridor of glass-walled cabins under a lit wooden ceiling",
  "Shared table with six chairs beside frosted glass cabins",
  "Solo cabin with a wooden desk and etched glass wall",
  "Sree Devi Complex, the building Spacio Workspace is in",
  "Single desk inside a glass cabin",
  "Water feature against a green wall at the centre",
];
const gallery = GALLERY_FIRST.map((name, i) => ({ src: `/images/${name}.jpg`, alt: GALLERY_ALT[i] }));

export function HomePage() {
  return (
    <div className="bg-white">
      <QuietDoor />
      <WorkspaceFinder />

      <GoogleReviews headingLevel="h2" />
      <HomeVideoShowcase />

      {/* The Spacio experience */}
      <section className="bg-primary text-white py-14 md:py-20" aria-labelledby="why-heading">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl mb-12">
            <h2 id="why-heading" className="text-3xl md:text-4xl font-bold">
              Settled in on the first morning
            </h2>
            <p className="mt-3 text-white">
              The internet, meeting rooms and printing are already here. Bring your laptop and start.
            </p>
          </div>
          <PlayInView className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((item) => (
              <li key={item.title} className="accent-rule pt-5 [--rule:#fff]">
                {item.icon}
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-base font-medium text-white leading-relaxed">{item.description}</p>
              </li>
            ))}
          </PlayInView>
        </div>
      </section>

      {/* Gallery */}
      <section className="cv-auto mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="gallery-heading">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 id="gallery-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              The space, as it is
            </h2>
          </div>
          <Link href="/gallery" className="text-sm font-semibold text-primary hover:underline">
            View Gallery →
          </Link>
        </div>
        <PlayInView className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {gallery.map((img) => (
            <li key={img.src}>
              <div className="m-glass relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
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
            </li>
          ))}
        </PlayInView>
      </section>

      <WorkspaceChooser heading="Every plan and its price" />

      {/* Location */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="location-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="location-heading" className="text-3xl md:text-4xl font-bold text-neutral-900">
              A neighbourhood your clients already know
            </h2>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              Spacio Workspace is at Sree Devi Complex on N.A.T. Road in Basavanagudi, close to Gandhi Bazaar. It is an independent coworking space with private cabins, dedicated desks, day passes, meeting rooms and a virtual office. Bull Temple is about five minutes away and Lalbagh about ten. It is an easy base for work across South Bengaluru, including{" "}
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
                className="btn-line"
              >
                Directions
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

      <FaqSection items={BUYING_FAQS} title="Before you decide" />

      {/* Final conversion */}
      <section className="mx-auto max-w-7xl px-4 pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 md:px-12 md:py-20 text-center text-white">
          <SeasonLights />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {currentSeason() ? "Start 2027 with a door of your own" : "Sit in the chair before you decide"}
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
