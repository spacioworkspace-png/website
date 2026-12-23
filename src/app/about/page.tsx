import Image from "next/image";
import Link from "next/link";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { WA } from "@/lib/whatsapp-messages";

const INCLUDES = [
  { title: "Private cabins", desc: "Lockable offices for one, three or six people.", href: "/workspaces/solo-cabin" },
  { title: "Dedicated desks", desc: "An assigned seat with a locker and 24/7 access.", href: "/workspaces/dedicated-desks" },
  { title: "Meeting rooms", desc: "4 to 12 seats, with a display and video calling.", href: "/workspaces/meeting-rooms" },
  { title: "Virtual office", desc: "A GST and ROC address with mail handling.", href: "/workspaces/virtual-office" },
  { title: "Day pass", desc: "A seat for the day, 9 AM to 7 PM.", href: "/workspaces/day-pass" },
  { title: "1 Gbps internet", desc: "Fibre for calls, code and large files." },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:pt-10">
        <h1 className="max-w-[18ch]">Spacio Workspace, an office with a sense of place</h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-neutral-700">
          A boutique coworking centre at No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Basavanagudi, Bengaluru
          560004. Private cabins, dedicated desks, meeting rooms and a virtual office for professionals, founders and
          growing teams in South Bengaluru.
        </p>
        <div className="relative mt-10 aspect-[4/3] md:mt-14 md:aspect-[21/9]">
          <Image
            src="/images/spacio-sign-green-wall.jpg"
            alt="Spacio Workspace sign on a wall of green leaves at the Basavanagudi centre"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1232px"
            priority
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>Our story</h2>
            <div className="mt-5 max-w-[58ch] space-y-4 leading-relaxed text-neutral-700">
              <p>
                Spacio Workspace is an independently run coworking centre near Bull Temple, Lalbagh and Gandhi Bazaar. It
                was built for people who want a proper South Bengaluru office without signing a long lease in the CBD.
              </p>
              <p>
                We run one centre, and only one: Basavanagudi. So when you call +91 70227 80310, you are speaking to the
                people who look after the building you will work in.
              </p>
            </div>
          </div>
          <div>
            <h2>Why Basavanagudi</h2>
            <div className="mt-5 max-w-[58ch] space-y-4 leading-relaxed text-neutral-700">
              <p>
                This is one of Bangalore’s oldest neighbourhoods. Bull Temple is about five minutes away, Lalbagh about
                ten, and Gandhi Bazaar’s flower sellers and coffee are just outside.
              </p>
              <p>
                It is also a practical place to run a business: easy for clients to find, and close to home for much of{" "}
                <Link href="/locations/basavanagudi" className="text-link text-primary">
                  South Bengaluru
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lilac" aria-labelledby="vastu-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[4/3] lg:col-span-7 lg:aspect-[16/11]">
            <Image
              src="/images/water-fountain-ganesha-green-wall.jpg"
              alt="Stone water feature with a Ganesha idol and lotus flowers against a leaf wall at Spacio Workspace"
              fill
              className="object-cover"
              loading="lazy"
              sizes="(max-width: 1023px) 100vw, 58vw"
            />
          </div>
          <div className="lg:col-span-5 lg:self-center">
            <h2 id="vastu-heading">Planned with Vastu, and with care</h2>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-neutral-700">
              The centre follows Vastu principles, with running water and greenery at its heart. Whatever you believe,
              it is a gentle thing to walk past on the way to your desk.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-16">
        <h2 className="lg:col-span-4">What the centre includes</h2>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
          {INCLUDES.map((item) => (
            <div key={item.title}>
              <dt className="text-lg font-semibold">
                {item.href ? (
                  <Link href={item.href} className="text-link">
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">{item.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <PlanVideoSection showAllTours />
      <ClosingInvitation
        title="See where you would work"
        body="Tell us when suits you. We will show you the cabins, desks and meeting rooms, and answer every question you have."
        whatsappMessage={WA.tour}
        location="about"
      />
    </div>
  );
}
