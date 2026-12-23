import Image from "next/image";
import Link from "next/link";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { CallLink } from "@/components/ContactCtas";
import { Reveal } from "@/components/Reveal";
import { PLANS, priceLabel, whatsappUrl } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const collections = [
  {
    title: "Private Cabins",
    description: "A lock, a door and quiet. Cabins for one, three or six people, yours at any hour.",
    image: "/images/solo-cabin-workspace.jpg",
    href: "/workspaces/solo-cabin",
    message: WA.privateCabin,
    priority: false,
  },
  {
    title: "Dedicated Desks",
    description: "The same seat every morning, with a locker and 24/7 access.",
    image: "/images/workspace-numbered-cabins.jpg",
    href: "/workspaces/dedicated-desks",
    message: WA.dedicatedDesk,
    priority: true,
  },
  {
    title: "Day Pass",
    description: "One good working day, 9 AM to 7 PM, with no commitment after it.",
    image: "/images/workspace-yellow-green-walls.jpg",
    href: "/workspaces/day-pass",
    message: WA.dayPass,
    priority: true,
  },
  {
    title: "Virtual Office",
    description: "A Basavanagudi business address, with your mail handled and help with the paperwork.",
    image: "/images/building-exterior-sree-devi-complex.jpg",
    href: "/workspaces/virtual-office",
    message: WA.virtualOffice,
    priority: true,
  },
  {
    title: "Meeting Rooms",
    description: "A private room for about 4 to 12 people, with a screen for those joining by video.",
    image: "/images/meeting-room-frosted-glass.jpg",
    href: "/workspaces/meeting-rooms",
    message: WA.meetingRoom,
    priority: false,
  },
];

function pricePath(href: string) {
  const plan = PLANS.find((p) => p.path === href);
  return plan ? priceLabel(plan) : null;
}

export default function WorkspacesPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/10 via-orange-50/50 to-white overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50 pointer-events-none" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20">
          <div className="max-w-3xl">
            <span className="badge-premium mb-4 inline-block">Workspace collection</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight">
              Coworking and office space in <span className="text-gradient">Basavanagudi, Bangalore</span>
            </h1>
            <p className="mt-4 text-lg text-neutral-700 leading-relaxed">
              Five ways to work at Spacio, all under one roof near Gandhi Bazaar. Start with a single day, or walk straight into a cabin of your own.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/book-tour"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90"
              >
                Book a free tour
              </Link>
              <CallLink location="workspaces-hero-call" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-8">
          {collections.map((item, index) => (
            <Reveal key={item.title} delay={index * 40}>
              <article
                className={`group grid overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm hover:shadow-xl hover:border-primary/30 transition-all md:grid-cols-2 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/11] md:aspect-auto md:min-h-[300px] bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={`${item.title} at Spacio Workspace Basavanagudi`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
                <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-12 bg-gradient-to-br from-white to-orange-50/40">
                  {item.priority ? (
                    <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 text-primary text-xs font-semibold px-3 py-1">
                      Popular enquiry
                    </span>
                  ) : null}
                  <h2 className="text-2xl md:text-3xl font-bold text-neutral-900">{item.title}</h2>
                  <p className="mt-3 text-neutral-700 leading-relaxed max-w-md">{item.description}</p>
                  <p className="mt-3 text-lg font-bold text-neutral-900">{pricePath(item.href)}</p>
                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90 shadow-md shadow-primary/20"
                    >
                      View {item.title.toLowerCase()}
                    </Link>
                    <a
                      href={whatsappUrl(item.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-primary/30 px-5 text-sm font-semibold text-primary hover:bg-primary/5"
                    >
                      WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <PlanVideoSection showAllTours />
      <PublicTransportSection />

      <section className="bg-gradient-to-br from-primary/15 via-orange-50 to-white">
        <div className="mx-auto max-w-3xl px-4 py-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Not sure which option fits?</h2>
          <p className="mt-4 text-neutral-700">
            Take a free tour and sit in both. It is the easiest way to choose between a day pass, a desk, a cabin and a virtual office.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/book-tour"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-primary px-7 text-sm font-semibold text-white shadow-lg shadow-primary/25"
            >
              Book a Free Tour
            </Link>
            <a
              href={whatsappUrl(WA.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-primary px-7 text-sm font-semibold text-primary"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
