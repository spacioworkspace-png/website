import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HomeVideoShowcase } from "@/components/home/HomeVideoShowcase";
import { SpaceFinder } from "@/components/SpaceFinder";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { WhatsAppLink } from "@/components/ContactCtas";
import { ADDRESS, MAPS_URL, SITE_FAQS, priceInText } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const INCLUDED = [
  {
    title: "Open when you are",
    description: "Cabin and desk members come and go at any hour, every day of the year.",
  },
  {
    title: "Internet that keeps up",
    description: "1 Gbps fibre for video calls, large files and a full team online together.",
  },
  {
    title: "Power that stays on",
    description: "Power backup, so an outage outside does not end your meeting inside.",
  },
  {
    title: "A place for your things",
    description: "Locker storage with every dedicated desk, and a cabin you can lock.",
  },
  {
    title: "A room for guests",
    description: "Meeting rooms for about 4 to 12 people, with a screen for hybrid calls.",
  },
  {
    title: "One team to ask",
    description: "Your plan, a printout or a visitor: call or WhatsApp the same people each time.",
  },
];

export function HomePage() {
  return (
    <div className="bg-white">
      {/* What Spacio is */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28" aria-labelledby="brand-intro-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:self-center">
            <h2 id="brand-intro-heading">Calm is the first thing you notice</h2>
            <div className="mt-6 max-w-[58ch] space-y-4 text-lg leading-relaxed text-neutral-700">
              <p>
                Water runs down a lit stone wall. Leaves climb the walls around it. Past the glass, people are working,
                and nobody is raising their voice.
              </p>
              <p>
                Spacio Workspace is an independently run coworking space at Sree Devi Complex, N.A.T. Road,
                Basavanagudi. It offers private cabins for one, three or six people, dedicated desks, day passes,
                meeting rooms and a virtual office, without a long commercial lease.
              </p>
            </div>
            <Link href="/about" className="text-link mt-7 inline-block text-primary">
              About Spacio Workspace
            </Link>
          </div>
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:col-span-6 lg:aspect-[5/6]">
            <Image
              src="/images/water-fountain-ganesha-green-wall.jpg"
              alt="Lit stone water feature with a Ganesha idol against a green leaf wall at Spacio Workspace"
              fill
              className="object-cover object-[46%_50%]"
              sizes="(max-width: 1023px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Two signature spaces */}
      <section className="bg-lilac" aria-labelledby="spaces-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
          <h2 id="spaces-heading" className="max-w-[18ch]">
            Two ways to make it yours
          </h2>
          <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-10">
            <article className="lg:col-span-7">
              <div className="relative aspect-[4/3] lg:aspect-[16/10]">
                <Image
                  src="/images/glass-cabins-daylight.jpg"
                  alt="Row of frosted-glass private cabins at Spacio Workspace, Basavanagudi"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  loading="lazy"
                />
              </div>
              <h3 className="display mt-6 text-3xl">
                <Link href="/workspaces/solo-cabin" className="hover:text-primary">
                  A private cabin
                </Link>
              </h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-neutral-700">
                Frosted glass, a door that locks and quiet behind it. Take the confidential call, spread out the
                drawings, bring the client in.
              </p>
              <ul className="mt-5 max-w-xl divide-y divide-neutral-300 border-y border-neutral-300">
                {[
                  { href: "/workspaces/solo-cabin", label: "Solo cabin", id: "solo-cabin" },
                  { href: "/workspaces/three-seater-cabin", label: "3-seater cabin", id: "three-seater-cabin" },
                  { href: "/workspaces/six-seater-cabin", label: "6-seater cabin", id: "six-seater-cabin" },
                ].map((cabin) => (
                  <li key={cabin.id}>
                    <Link
                      href={cabin.href}
                      className="flex justify-between gap-4 py-3.5 font-medium hover:text-primary"
                    >
                      <span>{cabin.label}</span>
                      <span className="text-neutral-700">{priceInText(cabin.id)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
            <article className="lg:col-span-5 lg:pt-32">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/workspace-orange-screens.jpg"
                  alt="Dedicated desks with privacy screens at Spacio Workspace, Basavanagudi"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  loading="lazy"
                />
              </div>
              <h3 className="display mt-6 text-3xl">
                <Link href="/workspaces/dedicated-desks" className="hover:text-primary">
                  A desk of your own
                </Link>
              </h3>
              <p className="mt-3 max-w-[50ch] leading-relaxed text-neutral-700">
                The same seat every morning, exactly as you left it. A privacy screen, a locker and good people around
                you.
              </p>
              <p className="mt-5 border-y border-neutral-300 py-3.5">
                <Link
                  href="/workspaces/dedicated-desks"
                  className="flex justify-between gap-4 font-medium hover:text-primary"
                >
                  <span>Dedicated desk</span>
                  <span className="text-neutral-700">{priceInText("dedicated-desks")}</span>
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <SpaceFinder />

      {/* What membership feels like */}
      <section className="cv-auto border-t border-neutral-200" aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="why-heading">The details are taken care of</h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-neutral-700">
              You came here to work. These are the things you should never have to think about.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {INCLUDED.map((item) => (
              <div key={item.title}>
                <dt className="text-lg font-semibold">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-neutral-700">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <HomeVideoShowcase />

      <GoogleReviews headingLevel="h2" />

      {/* Location */}
      <section className="bg-lilac" aria-labelledby="location-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="lg:self-center">
            <h2 id="location-heading">Old Bangalore at the doorstep</h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-neutral-700">
              Gandhi Bazaar for flowers and filter coffee. Bull Temple about five minutes away, Lalbagh about ten. Your
              clients will know exactly where you are, and so will anyone coming from{" "}
              <Link href="/locations/jayanagar" className="text-link text-primary">
                nearby Jayanagar
              </Link>
              .
            </p>
            <address className="mt-6 max-w-[44ch] font-medium not-italic leading-relaxed">{ADDRESS.line}</address>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Get directions
              </a>
              <Link href="/locations/basavanagudi" className="text-link text-primary">
                Metro, bus and landmarks
              </Link>
              <WhatsAppLink
                location="home_location_whatsapp"
                message={WA.tour}
                variant="inherit"
                className="font-semibold text-primary"
              >
                Plan a visit on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
          <iframe
            className="aspect-[4/3] w-full bg-neutral-200"
            loading="lazy"
            title="Map of Spacio Workspace, Basavanagudi"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Spacio%20Workspace%20Basavanagudi%20Sree%20Devi%20Complex&output=embed"
          />
        </div>
      </section>

      <FaqSection items={SITE_FAQS} title="Questions people ask about Spacio" />

      <ClosingInvitation
        title="Come and sit in it"
        body="Fifteen to twenty minutes, no charge and no pressure. Walk the floor, try the chair, close the cabin door and hear how quiet it gets."
        whatsappMessage={WA.general}
        location="home_final"
      />
    </div>
  );
}
