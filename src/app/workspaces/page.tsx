import Image from "next/image";
import Link from "next/link";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { FaqSection } from "@/components/FaqSection";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { SpaceFinder } from "@/components/SpaceFinder";
import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { PLANS, SITE_FAQS, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const collections = [
  {
    title: "Private cabins",
    description:
      "Glass, a lock and quiet. Cabins for one, three or six people, yours at any hour. There are only so many, so ask early.",
    image: "/images/solo-cabin-workspace.jpg",
    href: "/workspaces/solo-cabin",
    message: WA.privateCabin,
  },
  {
    title: "Dedicated desks",
    description: "The same seat every morning, with a privacy screen, a locker and 24/7 access.",
    image: "/images/workspace-orange-screens.jpg",
    href: "/workspaces/dedicated-desks",
    message: WA.dedicatedDesk,
  },
  {
    title: "Day pass",
    description: "One good working day, 9 AM to 7 PM, with fast internet and no commitment after it.",
    image: "/images/glass-cabins-daylight.jpg",
    href: "/workspaces/day-pass",
    message: WA.dayPass,
  },
  {
    title: "Meeting rooms",
    description: "A private room for about 4 to 12 people, with a screen for the ones joining by video.",
    image: "/images/meeting-room-frosted-glass.jpg",
    href: "/workspaces/meeting-rooms",
    message: WA.meetingRoom,
  },
  {
    title: "Virtual office",
    description: "A Basavanagudi business address with mail handling and help with the paperwork.",
    image: "/images/building-exterior-sree-devi-complex.jpg",
    href: "/workspaces/virtual-office",
    message: WA.virtualOffice,
  },
];

function planPrice(href: string) {
  const plan = PLANS.find((p) => p.path === href);
  return plan ? priceLabel(plan) : null;
}

export default function WorkspacesPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 md:pb-20 lg:pt-10">
        <h1 className="max-w-[18ch]">Coworking and office space in Basavanagudi, Bangalore</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
          Five ways to work at Spacio, all under one roof near Gandhi Bazaar. Start with a day and stay for years, or
          walk straight into a cabin of your own.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href="/book-tour" className="btn btn-solid">
            Book a private tour
          </Link>
          <CallLink location="workspaces-hero-call" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pb-16 sm:px-6 md:space-y-24 md:pb-28">
        {collections.map((item, index) => (
          <article key={item.title} className="grid items-center gap-7 md:grid-cols-12 md:gap-12">
            <div
              className={`relative aspect-[4/3] md:col-span-7 md:aspect-[16/10] ${index % 2 === 1 ? "md:order-2" : ""}`}
            >
              <Image
                src={item.image}
                alt={`${item.title} at Spacio Workspace, Basavanagudi`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 58vw"
                priority={index === 0}
              />
            </div>
            <div className="md:col-span-5">
              <h2>{item.title}</h2>
              <p className="mt-3 text-xl font-medium text-primary">{planPrice(item.href)}</p>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-neutral-700">{item.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href={item.href} className="btn btn-line">
                  See {item.title.toLowerCase()}
                </Link>
                <WhatsAppLink
                  message={item.message}
                  location={`workspaces_${item.title.toLowerCase().replace(/\s+/g, "_")}`}
                  variant="inherit"
                  className="font-semibold text-primary"
                >
                  Ask on WhatsApp
                </WhatsAppLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="bg-lilac">
        <SpaceFinder />
      </div>
      <PlanVideoSection showAllTours />
      <PublicTransportSection />
      <FaqSection items={[SITE_FAQS[2], SITE_FAQS[3], SITE_FAQS[4]]} title="Choosing a workspace plan" />
      <ClosingInvitation
        title="Still deciding? Sit in both"
        body="A tour is the easiest way to choose between a day pass, a desk, a cabin and a virtual office."
        whatsappMessage={WA.general}
        location="workspaces_final"
      />
    </div>
  );
}
