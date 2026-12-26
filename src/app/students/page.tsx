import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ContactCtas";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqSection } from "@/components/FaqSection";
import { PageIntro } from "@/components/PageIntro";
import { pageMeta } from "@/lib/seo";
import { getPlan, priceLabel, STUDENT_DAY_PASS } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Study Space for Students in Basavanagudi | Spacio",
  description:
    "A desk, fast internet, tea and coffee for ₹150 a day for students, close to BMS College of Engineering and National College, Basavanagudi. Message us to check a seat.",
  path: "/students",
  keywords: ["study space Basavanagudi", "study room Basavanagudi", "coworking space for students Bangalore"],
  ogImage: "/images/workspace-orange-screens.jpg",
  ogAlt: "Desks with orange screens at Spacio Workspace, Basavanagudi",
});

const WAYS = [
  {
    need: "One good day",
    planId: "day-pass",
    price: `₹${STUDENT_DAY_PASS} a day for students`,
    text: "For a deadline, a mock test or the week before exams. A seat from 9 AM to 7 PM, with fast internet, tea and coffee.",
    link: "See the day pass",
  },
  {
    need: "Every day until exams",
    planId: "dedicated-desks",
    text: "The same desk each time, a locker for your books, and the door open to you at any hour.",
    link: "See dedicated desks",
  },
  {
    need: "A group project",
    planId: "meeting-rooms",
    text: "A room for about 4 to 12 people with a wall screen and a whiteboard, by the hour. Split the cost between you.",
    link: "See meeting rooms",
  },
];

/** Grouped by straight-line distance on the map, checked 24 December 2026. */
const COLLEGES = [
  {
    distance: "Within 1 km",
    names: [
      "BMS College of Engineering",
      "BMS College of Architecture",
      "APS College of Commerce",
      "APS College of Arts and Science",
      "National College, Basavanagudi",
      "VVN Degree College",
      "BMS College of Commerce and Management",
    ],
  },
  {
    distance: "1 to 1.5 km",
    names: [
      "Jain College, Vasavi Road",
      "VV Puram College of Arts and Commerce",
      "Bangalore Institute of Technology",
      "Vijaya College, R.V. Road",
      "Surana College, South End Road",
    ],
  },
];

const FAQS = [
  {
    q: "How much does it cost to study at Spacio for a day?",
    a: "₹150 for students. The usual price is ₹200. It covers a seat from 9 AM to 7 PM, fast internet, tea and coffee.",
  },
  {
    q: "Is a day pass or a monthly desk cheaper?",
    a: "Up to 26 days a month, student day passes cost less than the ₹4,000 desk. The desk also gives you a locker and access at any hour, so it can still be worth it before exams.",
  },
  {
    q: "How do I get the student price?",
    a: "Tell us your college when you message to check a seat. You need to be 18 or over.",
  },
  {
    q: "Are you open on Sundays?",
    a: "Yes. Message us first to check that a seat is free.",
  },
  {
    q: "Can I study here at night?",
    a: "Yes, if you have a dedicated desk or a cabin, because those members have 24/7 access. Day passes run from 9 AM to 7 PM.",
  },
  {
    q: "Can our project group work together?",
    a: "Yes. Book a meeting room by the hour for about 4 to 12 people. Send us the date, time and number of people and we will tell you the price.",
  },
  {
    q: "Can I get a refund on a day pass?",
    a: "No, day passes are not refundable once bought. Message us first to check that a seat is free on your day.",
  },
];

const heading = "text-3xl text-neutral-900 md:text-4xl";
const link = "font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4";

export default function StudentsPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Study space for students in Basavanagudi, Bangalore"
        title="Library full? Home too loud?"
        text="Students aged 18 or over get a desk for the day for ₹150, with fast internet, tea and coffee, from 9 AM to 7 PM, Sundays included. We are on N.A.T. Road, close to Gandhi Bazaar."
      >
        <WhatsAppLink location="students-hero-whatsapp" message={WA.student} variant="inherit" className="btn-main">
          Check a seat on WhatsApp
        </WhatsAppLink>
        <Link href="/book-tour" className="btn-line">
          See it first, free
        </Link>
      </PageIntro>

      <div className="mx-auto max-w-7xl px-4">
        <div className="photo relative aspect-[16/10] overflow-hidden bg-neutral-100 md:aspect-[21/9]">
          <Image
            src="/images/workspace-orange-screens.jpg"
            alt="Marble-topped desks with orange screens beside frosted glass cabins"
            fill
            className="object-cover"
            quality={68}
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-14 md:pt-20" aria-labelledby="ways-heading">
        <h2 id="ways-heading" className={heading}>
          What do you need it for?
        </h2>
        <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
          {WAYS.map((way) => {
            const plan = getPlan(way.planId);
            if (!plan) return null;
            return (
              <li key={way.planId} className="accent-rule py-6">
                <h3 className="text-xl font-semibold text-neutral-900">{way.need}</h3>
                <p className="mt-2 text-lg font-semibold text-[var(--orange-ink)]">{way.price ?? priceLabel(plan)}</p>
                <p className="mt-3 leading-relaxed text-neutral-700">{way.text}</p>
                <p className="mt-4">
                  <Link href={plan.path} className={link}>
                    {way.link}
                  </Link>
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 md:pt-20" aria-labelledby="colleges-heading">
        <h2 id="colleges-heading" className={heading}>
          Colleges close by
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-neutral-700">
          Distances are in a straight line on the map, so the walk is a little longer. BMTC buses stop two to three minutes
          from our door.
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {COLLEGES.map((group) => (
            <div key={group.distance}>
              <h3 className="text-xl font-semibold text-neutral-900">{group.distance}</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700 marker:text-primary">
                {group.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-600">
          Spacio Workspace is independent and is not connected with any of these colleges.
        </p>
      </section>

      <FaqSection items={FAQS} title="Before you come" />

      <EnquirySection
        heading="Coming with friends?"
        text="Tell us the day and how many seats you need, or the time and size of your project group. We will tell you what is free."
        button="Check seats"
        need="Day pass"
        hint="For example: this Saturday, three of us, exam week"
        trackingLocation="students"
        whatsappMessage={WA.student}
      />
    </div>
  );
}
