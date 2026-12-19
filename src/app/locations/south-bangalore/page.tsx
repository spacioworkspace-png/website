import Link from "next/link";
import Image from "next/image";
import { FaqSection } from "@/components/FaqSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { ADDRESS, MAPS_URL, PHONE_DISPLAY, PHONE_HREF, SITE_FAQS, whatsappUrl } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Coworking Space in South Bangalore | Spacio Basavanagudi",
  description:
    "Spacio Workspace is a coworking space in Basavanagudi, South Bangalore: private cabins, dedicated desks, day pass, meeting rooms and a virtual office.",
  path: "/locations/south-bangalore",
  keywords: [
    ...SEO_KEYWORDS.location,
    "coworking space south bangalore",
    "coworking space in south bengaluru",
  ],
  ogImage: "/images/building-exterior-sree-devi-complex.jpg",
  ogAlt: "Spacio Workspace in Basavanagudi, South Bangalore",
});

const faqs = [
  SITE_FAQS[0],
  {
    q: "Is Spacio Workspace in South Bangalore?",
    a: "Yes. The centre is in Basavanagudi, in South Bengaluru, at N.A.T. Road, Gandhi Bazaar. Spacio operates one physical centre and has no other branches.",
  },
  SITE_FAQS[9],
  SITE_FAQS[3],
  SITE_FAQS[2],
  SITE_FAQS[8],
];

export default function SouthBangalorePage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/10 via-orange-50/40 to-white overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-40 pointer-events-none" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20">
          <div className="max-w-3xl">
            <span className="badge-premium mb-4 inline-block">South Bengaluru · Basavanagudi</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight">
              Coworking space in South Bangalore, in{" "}
              <span className="text-gradient">Basavanagudi</span>.
            </h1>
            <p className="mt-5 text-lg text-neutral-700 leading-relaxed">
              Spacio Workspace has one centre, on N.A.T. Road in Gandhi Bazaar, Basavanagudi. It serves founders,
              consultants and teams across South Bengaluru, including Jayanagar, JP Nagar and Banashankari.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 items-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl bg-neutral-100">
              <Image
                src="/images/building-exterior-sree-devi-complex.jpg"
                alt="Spacio Workspace at Sree Devi Complex, Basavanagudi, South Bangalore"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="rounded-3xl border border-primary/15 bg-gradient-to-br from-white to-orange-50/50 p-6 sm:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-900">Getting to Spacio</h2>
              <ul className="mt-5 space-y-3 text-neutral-700 leading-relaxed list-disc pl-5">
                <li>The centre is on N.A.T. Road, Gandhi Bazaar, close to Bull Temple and Lalbagh.</li>
                <li>Lalbagh Metro (Green Line) is about 2.5 km from the centre.</li>
                <li>BMTC routes serve Gandhi Bazaar and surrounding corridors.</li>
                <li>
                  Coming from Jayanagar? See{" "}
                  <Link href="/locations/jayanagar" className="font-semibold text-primary hover:underline">
                    how to reach Spacio from Jayanagar
                  </Link>
                  .
                </li>
              </ul>
              <p className="mt-6 text-sm text-neutral-800 leading-relaxed">
                <strong>Spacio Workspace</strong>
                <br />
                {ADDRESS.line}
                <br />
                Phone:{" "}
                <a href={PHONE_HREF} className="font-semibold text-primary">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book-tour"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white"
                >
                  Book a Free Tour
                </Link>
                <a
                  href={whatsappUrl(WA.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-primary/30 px-5 text-sm font-semibold text-primary"
                >
                  WhatsApp Us
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-300 px-5 text-sm font-semibold text-neutral-800"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/workspaces/day-pass", label: "Day Pass", detail: "Flexible 9 AM–7 PM coworking days" },
              { href: "/workspaces/dedicated-desks", label: "Dedicated Desks", detail: "A consistent everyday seat" },
              { href: "/workspaces/virtual-office", label: "Virtual Office", detail: "Basavanagudi business address" },
              { href: "/workspaces/solo-cabin", label: "Private Cabins", detail: "Enquire for limited availability" },
              { href: "/workspaces/meeting-rooms", label: "Meeting Rooms", detail: "AV-ready rooms for 4–12" },
              { href: "/locations/basavanagudi", label: "Basavanagudi guide", detail: "Neighbourhood and landmarks" },
              { href: "/guides/choose-a-workspace-plan", label: "Choosing a plan", detail: "Day pass, desk or cabin" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-neutral-200 bg-white p-5 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className="text-lg font-bold text-neutral-900">{item.label}</div>
                <p className="mt-2 text-sm text-neutral-600">{item.detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PublicTransportSection />
      <FaqSection items={faqs} title="South Bangalore — FAQs" />
    </div>
  );
}
