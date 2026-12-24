import Image from "next/image";
import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { PlayInView } from "@/components/PlayInView";
import { PricingTable } from "@/components/PricingTable";
import { VideoTourLibrary } from "@/components/VideoTourLibrary";
import { faqJsonLd, imageGalleryJsonLd } from "@/lib/schema";
import { MAPS_URL, priceInText } from "@/lib/site";

/** The first day Search Console shows this page in Google results. */
const PUBLISHED = "2026-02-08";
/** Change this whenever the photos or words on this page change. */
const UPDATED = "2026-12-24";

type Photo = { file: string; caption: string; alt: string; wide?: boolean };

const CABINS: Photo[] = [
  { file: "office-corridor-glass-partitions", caption: "The cabin corridor", alt: "Corridor of glass-walled cabins under a lit wooden ceiling", wide: true },
  { file: "solo-cabin-workspace", caption: "Solo cabin", alt: "Solo cabin with a wooden desk, high-back chair and etched glass wall" },
  { file: "workspace-numbered-cabins", caption: "Single desk in a cabin", alt: "Single desk with a green screen inside a glass cabin" },
  { file: "3-seater-cabin-orange-screens", caption: "3-seater cabin", alt: "Cabin with a long white desk, green screens and three chairs" },
  { file: "6-seater-cabin-workspace", caption: "6-seater cabin", alt: "Team cabin with six chairs and orange desk screens" },
];
const DESKS: Photo[] = [
  { file: "workspace-orange-screens", caption: "Dedicated desks", alt: "Marble-topped desks with orange screens beside frosted glass cabins" },
  { file: "workspace-yellow-green-walls", caption: "Shared workspace", alt: "Glass-walled cabins in the shared workspace" },
];
const MEETING: Photo[] = [
  { file: "meeting-room-frosted-glass", caption: "Meeting room", alt: "Meeting room with a wall screen, whiteboard and a long table", wide: true },
];
const CENTRE: Photo[] = [
  { file: "spacio-sign-green-wall", caption: "The green wall", alt: "Spacio Workspace sign on a wall of green leaves" },
  { file: "water-fountain-ganesha-green-wall", caption: "Water feature", alt: "Water feature with a Ganesha idol against a green wall" },
  { file: "building-exterior-sree-devi-complex", caption: "Sree Devi Complex, N.A.T. Road", alt: "Sree Devi Complex seen from the street" },
];

const SOURCES = {
  study: {
    url: "https://escholarship.org/uc/item/2gq017pb",
    name: "Workspace satisfaction: The privacy-communication trade-off in open-plan offices",
    detail: "Kim and de Dear, Journal of Environmental Psychology, 2013",
  },
  iso: {
    url: "https://www.iso.org/standard/74237.html",
    name: "ISO 22955:2021, Acoustic quality of open office spaces",
    detail: "International Organization for Standardization",
  },
  trai: {
    url: "https://www.trai.gov.in/sites/default/files/2026-10/QPIR_12102026.pdf",
    name: "The Indian Telecom Services Performance Indicators, April to June 2026",
    detail: "Telecom Regulatory Authority of India",
  },
};

const FAQS: { q: string; a: string; source?: { url: string; label: string } }[] = [
  {
    q: "Are these real photos of Spacio Workspace?",
    a: "Yes. Every photo on this page was taken at our one centre, at Sree Devi Complex on N.A.T. Road in Basavanagudi. Cabins differ in size and layout, so ask to see the one that is free now.",
  },
  {
    q: "Is there a cabin for a single person?",
    a: `Yes. The solo cabin is a lockable glass room for one, ${priceInText("solo-cabin")}. The price depends on which cabin is free.`,
  },
  {
    q: "Is a private cabin quieter than an open desk?",
    a: "People tend to find it so. In a large office survey, people in enclosed private offices were more satisfied with noise and privacy than people in open-plan offices. We have not measured our own cabins, so sit in one during your tour and judge for yourself.",
    source: { url: SOURCES.study.url, label: "Read the study" },
  },
  {
    q: "Can I use the workspace 24 hours a day?",
    a: "Cabin and dedicated desk members can come in at any hour, every day. Day pass guests can work from 9 AM to 7 PM.",
  },
  {
    q: "Can I see the space before I book?",
    a: "Yes. A private tour is free and takes 15 to 20 minutes. Choose a time on the tour page, or call or WhatsApp us on +91 70227 80310.",
  },
];

const link = "font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4";
const list = "mt-4 list-disc space-y-1.5 pl-5 leading-relaxed text-neutral-700 marker:text-primary";
const heading = "text-3xl text-neutral-900 md:text-4xl";

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  );
}

function Photos({ photos, columns, first = false }: { photos: Photo[]; columns: 2 | 3; first?: boolean }) {
  return (
    <PlayInView className={`grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-5 md:gap-y-9 ${columns === 3 ? "md:grid-cols-3" : ""}`}>
      {photos.map((photo, i) => (
        <li key={photo.file} className={photo.wide ? "col-span-2" : ""}>
          <figure>
            <div className={`photo m-glass relative overflow-hidden bg-neutral-100 ${photo.wide ? "aspect-[16/9]" : "aspect-[4/3] md:aspect-[8/9.3]"}`}>
              <Image
                src={`/images/${photo.file}.jpg`}
                alt={photo.alt}
                fill
                className="object-cover"
                loading={first && i === 0 ? "eager" : "lazy"}
                quality={68}
                sizes={photo.wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
              />
            </div>
            <figcaption className="mt-2 text-sm text-neutral-700">{photo.caption}</figcaption>
          </figure>
        </li>
      ))}
    </PlayInView>
  );
}

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={imageGalleryJsonLd({
          path: "/gallery",
          name: "Photos of Spacio Workspace, Basavanagudi",
          datePublished: PUBLISHED,
          dateModified: UPDATED,
          photos: [...CABINS, ...DESKS, ...MEETING, ...CENTRE],
          citations: Object.values(SOURCES),
        })}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <PageIntro
        eyebrow="Photos of our office space in Basavanagudi, Bangalore"
        title="The space, as it is"
        text="Every photo was taken at the centre you will visit. Private cabins start at ₹8,500 a month and a dedicated desk is ₹4,000."
      >
        <Link href="/book-tour" className="btn-main">
          Book a private tour
        </Link>
        <CallLink location="gallery-cta" variant="inherit" className="btn-line" />
      </PageIntro>

      <div className="mx-auto max-w-7xl space-y-16 px-4 md:space-y-24">
        <section aria-labelledby="cabins-heading">
          <div className="mb-8 max-w-2xl">
            <h2 id="cabins-heading" className={heading}>
              Private cabins
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Lockable glass rooms for one, three or six people. In{" "}
              <Source href={SOURCES.study.url}>a large office survey</Source>, people in enclosed private offices were more
              satisfied with noise and privacy than people in open-plan offices.
            </p>
          </div>
          <Photos photos={CABINS} columns={3} first />
        </section>

        <section aria-labelledby="desks-heading" className="grid gap-8 md:grid-cols-3 md:gap-5">
          <div className="md:pr-6">
            <h2 id="desks-heading" className={heading}>
              Desks
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Your own seat in the shared workspace. Sound in open offices matters enough to have{" "}
              <Source href={SOURCES.iso.url}>its own ISO standard</Source>, so if you take private calls all day, look at a
              cabin first.
            </p>
            <ul className={list}>
              <li>The same desk every day</li>
              <li>A locker for your things</li>
              <li>24/7 access for members</li>
              <li>
                1 Gbps internet. India defines broadband as <Source href={SOURCES.trai.url}>at least 2 Mbps</Source>.
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <Photos photos={DESKS} columns={2} />
          </div>
        </section>

        <section aria-labelledby="meeting-heading" className="grid gap-8 md:grid-cols-3 md:gap-5">
          <div className="md:order-last md:pl-6">
            <h2 id="meeting-heading" className={heading}>
              Meeting room
            </h2>
            <ul className={list}>
              <li>For about 4 to 12 people</li>
              <li>Wall screen for video calls</li>
              <li>Whiteboard</li>
              <li>Booked by the hour</li>
              <li>Full refund if you cancel 24 hours before</li>
            </ul>
            <p className="mt-5">
              <Link href="/workspaces/meeting-rooms" className={link}>
                See meeting rooms
              </Link>
            </p>
          </div>
          <div className="md:col-span-2">
            <Photos photos={MEETING} columns={2} />
          </div>
        </section>

        <section aria-labelledby="centre-heading">
          <div className="mb-8 max-w-2xl">
            <h2 id="centre-heading" className={heading}>
              Around the centre
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-700">
              What you pass on the way to your desk, and the building to look for from the road.{" "}
              <Source href={MAPS_URL}>Find us on Google Maps</Source>.
            </p>
          </div>
          <Photos photos={CENTRE} columns={3} />
        </section>
      </div>

      <div className="pt-16 md:pt-24">
        <PricingTable origin="gallery" heading="What each space fits and costs" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <VideoTourLibrary />
      </section>

      <div className="bg-[var(--orange-soft)] py-14 md:py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-4">
          {FAQS.map((item) => (
            <div key={item.q}>
              <h2 className="text-2xl text-neutral-900 md:text-3xl">{item.q}</h2>
              <p className="mt-3 text-lg leading-relaxed text-neutral-700">{item.a}</p>
              {item.source ? (
                <p className="mt-2">
                  <Source href={item.source.url}>{item.source.label}</Source>
                </p>
              ) : null}
            </div>
          ))}
          <Link href="/book-tour" className="btn-main">
            Book a private tour
          </Link>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-12" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-xl text-neutral-900">
          Sources
        </h2>
        <ul className="mt-4 space-y-3 text-neutral-700">
          {Object.values(SOURCES).map((source) => (
            <li key={source.url}>
              <Source href={source.url}>{source.name}</Source>
              <span className="block text-sm">{source.detail}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-neutral-600">
          Prices, access and room details are our own. Page updated <time dateTime={UPDATED}>{formatDate(UPDATED)}</time>.
        </p>
      </section>
    </div>
  );
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
