export const SITE_URL = "https://www.spacioworkspace.com";
export const SITE_NAME = "Spacio Workspace";
export const SITE_UPDATED = "2026-12-24";

export const PHONE_DISPLAY = "+91 70227 80310";
export const PHONE_TEL = "+917022780310";
export const PHONE_HREF = `tel:${PHONE_TEL}`;
export const EMAIL = "hello@spacioworkspace.com";
export const WHATSAPP_URL = "https://wa.me/917022780310";

export function whatsappUrl(text?: string): string {
  return text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL;
}

export const ADDRESS = {
  street: "No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar",
  locality: "Basavanagudi",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560004",
  country: "IN",
  countryName: "India",
  line: "No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Basavanagudi, Bengaluru, Karnataka 560004",
};

export const GEO = {
  latitude: 12.9449135,
  longitude: 77.5658325,
};

export const MAPS_URL =
  "https://www.google.com/maps/place/Spacio+Workspace/@12.9449135,77.5658325,17z";

export const INSTAGRAM_URL = "https://www.instagram.com/spacioworkspace";

export const OG_IMAGE = "/og-image.jpg";

export const LANDMARKS = ["Bull Temple", "Lalbagh Botanical Gardens", "Gandhi Bazaar", "N.A.T. Road"];

export type Plan = {
  id: string;
  name: string;
  path: string;
  /** Billing cadence label */
  unitLabel: string;
  /** Smallest way to start on this plan — shown wherever a price is not set. */
  startingOption: string;
  /**
   * Public price in rupees. This is the only place to change a price: the plan pages,
   * plans table, FAQs, page titles/descriptions and structured data all read it.
   * Set `from: true` when it is a starting price. Leave out for "Price on enquiry".
   */
  price?: { amount: number; per: "hour" | "day" | "month" | "year"; from?: boolean };
  capacity: string;
  access: string;
  description: string;
  shortDescription: string;
  image: string;
  videoTour: string;
  ctaLabel: string;
  faqs: { q: string; a: string }[];
};

export const OVERVIEW_VIDEO_TOUR = {
  id: "overview",
  title: "Spacio Workspace centre tour",
  description:
    "A walkthrough of Spacio Workspace in Basavanagudi — private cabins, dedicated desks, meeting rooms and common areas.",
  src: "/tour.mp4",
  poster: "/images/building-exterior-sree-devi-complex.jpg",
};

/** Student price for a day pass, in rupees. Students must be 18 or over. */
export const STUDENT_DAY_PASS = 150;

export const PLANS: Plan[] = [
  {
    id: "day-pass",
    name: "Day pass",
    path: "/workspaces/day-pass",
    unitLabel: "flexible day access",
    startingOption: "One day, no monthly commitment",
    price: { amount: 200, per: "day" },
    capacity: "1 person",
    access: "9 AM–7 PM",
    description: "Full-day coworking access from 9 AM to 7 PM at Spacio Workspace, Basavanagudi.",
    shortDescription: "Work for a day with WiFi, common areas and a professional setting.",
    image: "/images/workspace-yellow-green-walls.jpg",
    videoTour: "/tour.mp4",
    ctaLabel: "Enquire About Day Pass",
    faqs: [
      {
        q: "Can I book a day pass at Spacio Workspace?",
        a: "Yes. Day passes are available for single-day coworking access from 9 AM to 7 PM, including high-speed WiFi and common areas. WhatsApp us to check seats.",
      },
      {
        q: "Is there a student price for the day pass?",
        a: `Yes. Students aged 18 or over pay ₹${STUDENT_DAY_PASS} a day instead of ₹200. Tell us your college when you message.`,
      },
      {
        q: "Can I use a day pass on a Sunday?",
        a: "Yes, we are open on Sundays. Message us first to check that a seat is free.",
      },
      {
        q: "What is included in a Spacio day pass?",
        a: "A day pass includes a workspace seat, high-speed internet, printing support, beverages, and access to common areas at the Basavanagudi centre.",
      },
      {
        q: "Where is the day pass centre in Bangalore?",
        a: "Day passes are used at our Basavanagudi centre: No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Bengaluru 560004, near Bull Temple and Lalbagh.",
      },
    ],
  },
  {
    id: "dedicated-desks",
    name: "Dedicated desk",
    path: "/workspaces/dedicated-desks",
    unitLabel: "monthly membership",
    startingOption: "One assigned desk, monthly membership",
    price: { amount: 4000, per: "month" },
    capacity: "1 person",
    access: "24/7",
    description: "Assigned desk with 24/7 access at Spacio Workspace, Basavanagudi.",
    shortDescription: "Your fixed desk with locker storage and round-the-clock member access.",
    image: "/images/workspace-numbered-cabins.jpg",
    videoTour: "/dedicated-desks-tour.mp4",
    ctaLabel: "Enquire About Dedicated Desks",
    faqs: [
      {
        q: "Are dedicated desks available in Basavanagudi?",
        a: "Yes. Dedicated desks include an assigned seat, locker storage, 1Gbps internet and 24/7 access. Contact us for current availability.",
      },
      {
        q: "Is a dedicated desk better than a private cabin?",
        a: "Choose a dedicated desk for a fixed seat in a shared bay. Choose a private cabin if you need a door, privacy for calls, and a lockable room. Our team can help you decide on a tour.",
      },
      {
        q: "Can I try the space before taking a dedicated desk?",
        a: "Yes. Book a free tour, or work from the centre for a day on a day pass (9 AM–7 PM) before you commit to a monthly desk.",
      },
    ],
  },
  {
    id: "solo-cabin",
    name: "Solo cabin",
    path: "/workspaces/solo-cabin",
    unitLabel: "monthly membership",
    startingOption: "One-person cabin, monthly membership",
    price: { amount: 8500, per: "month", from: true },
    capacity: "1 person",
    access: "24/7",
    description: "Private 1-person cabin with 24/7 access at Spacio Workspace, Basavanagudi.",
    shortDescription: "A quiet enclosed cabin for focused work and confidential calls.",
    image: "/images/solo-cabin-workspace.jpg",
    videoTour: "/solo-cabin-tour.mp4",
    ctaLabel: "Enquire About Private Cabins",
    faqs: [
      {
        q: "Do you offer private cabins in Basavanagudi?",
        a: "Yes. Spacio offers solo, 3-seater and 6-seater private cabins with 1Gbps internet and 24/7 access. WhatsApp us for availability.",
      },
      {
        q: "Who is the solo cabin for?",
        a: "The solo cabin is for founders, consultants and professionals who need a quiet enclosed office in Basavanagudi.",
      },
      {
        q: "What cabin sizes do you have?",
        a: "Three sizes: a solo cabin for one person, a 3-seater cabin and a 6-seater cabin. Tell us your headcount and we will confirm which cabins are free.",
      },
    ],
  },
  {
    id: "three-seater-cabin",
    name: "3-seater cabin",
    path: "/workspaces/three-seater-cabin",
    unitLabel: "monthly membership",
    startingOption: "One cabin for up to three, monthly membership",
    price: { amount: 16000, per: "month", from: true },
    capacity: "Up to 3 people",
    access: "24/7",
    description: "Private cabin for up to three people at Spacio Workspace, Basavanagudi.",
    shortDescription: "A lockable cabin for co-founders and small partner teams.",
    image: "/images/3-seater-cabin-orange-screens.jpg",
    videoTour: "/three-seater-cabin-tour.mp4",
    ctaLabel: "Enquire About 3-Seater Cabins",
    faqs: [
      {
        q: "Is a 3-seater cabin available?",
        a: "Yes. The 3-seater cabin is built for co-founders or small teams who need a lockable office. Ask our team for current options.",
      },
    ],
  },
  {
    id: "six-seater-cabin",
    name: "6-seater cabin",
    path: "/workspaces/six-seater-cabin",
    unitLabel: "monthly membership",
    startingOption: "One cabin for up to six, monthly membership",
    price: { amount: 26000, per: "month", from: true },
    capacity: "Up to 6 people",
    access: "24/7",
    description: "Private cabin for teams of up to six at Spacio Workspace, Basavanagudi.",
    shortDescription: "A private team cabin without a long commercial lease.",
    image: "/images/6-seater-cabin-workspace.jpg",
    videoTour: "/six-seater-cabin-tour.mp4",
    ctaLabel: "Enquire About 6-Seater Cabins",
    faqs: [
      {
        q: "Do you have cabins for larger teams?",
        a: "Yes. The 6-seater cabin suits teams that need a private South Bangalore office. Contact us for availability.",
      },
    ],
  },
  {
    id: "meeting-rooms",
    name: "Meeting rooms",
    path: "/workspaces/meeting-rooms",
    unitLabel: "hourly booking",
    startingOption: "One room, booked by the hour",
    capacity: "About 4–12 people",
    access: "By booking",
    description: "Bookable meeting rooms for 4–12 people with AV for hybrid calls.",
    shortDescription: "Professional rooms for client meetings, interviews and team sessions.",
    image: "/images/meeting-room-frosted-glass.jpg",
    videoTour: "/meeting-rooms-tour.mp4",
    ctaLabel: "Enquire About Meeting Rooms",
    faqs: [
      {
        q: "Are meeting rooms available at Spacio Workspace?",
        a: "Yes. Meeting rooms for about 4 to 12 people have a screen for video calls and a whiteboard. WhatsApp us to check a time.",
      },
      {
        q: "How do I book a meeting room in Basavanagudi?",
        a: "Rooms are booked by the hour. Send us your date, time and headcount on WhatsApp or call +91 70227 80310 to confirm a slot. Cancel at least 24 hours before for a full refund.",
      },
    ],
  },
  {
    id: "virtual-office",
    name: "Virtual office",
    path: "/workspaces/virtual-office",
    unitLabel: "annual plan",
    startingOption: "Business address, annual plan",
    price: { amount: 15000, per: "year" },
    capacity: "Per business",
    access: "Mail handling",
    description: "GST and ROC business address with mail handling at Spacio Workspace, Basavanagudi.",
    shortDescription: "A professional Basavanagudi business address with mail handling support.",
    image: "/images/building-exterior-sree-devi-complex.jpg",
    videoTour: "/tour.mp4",
    ctaLabel: "Get Virtual Office Details",
    faqs: [
      {
        q: "Do you provide virtual office services?",
        a: "Yes. The virtual office plan gives you a Basavanagudi business address and handles your mail. Ask us for the document list before you pay.",
      },
      {
        q: "Can I use Spacio for GST registration in Bangalore?",
        a: "Virtual office members commonly use it for GST and company paperwork. The authorities decide on approval, so nobody can guarantee it. Ask for our document list first.",
      },
    ],
  },
];

export const SITE_FAQS: { q: string; a: string }[] = [
  {
    q: "Where is Spacio Workspace located?",
    a: "Spacio Workspace is at No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Basavanagudi, Bengaluru, Karnataka 560004 — near Bull Temple and Lalbagh. There is no separate Jayanagar branch; the physical centre is in Basavanagudi.",
  },
  {
    q: "What workspace options are available?",
    a: `Seven plans at one centre: ${PLANS.map((plan) => `${plan.name.toLowerCase()} (${plan.price ? priceInText(plan.id) : "price on enquiry"})`).join(", ")}.`,
  },
  {
    q: "Do you offer dedicated desks?",
    a: `Yes. A dedicated desk costs ${priceInText("dedicated-desks")} and includes an assigned seat, locker storage, 1Gbps internet and 24/7 access.`,
  },
  {
    q: "Can I book a day pass?",
    a: `Yes. A day pass costs ${priceInText("day-pass")} and covers coworking from 9 AM to 7 PM. WhatsApp us for same-day or next-day availability.`,
  },
  {
    q: "Are private cabins available?",
    a: `Yes. A solo cabin starts ${priceInText("solo-cabin")}, a 3-seater ${priceInText("three-seater-cabin")} and a 6-seater ${priceInText("six-seater-cabin")}. Cabins are limited, so ask for current availability and a private tour.`,
  },
  {
    q: "Do you offer virtual office services?",
    a: "Yes. Virtual office includes a Basavanagudi business address with mail handling. Ask our team for documentation support. GST registration approval is decided by the authorities, not Spacio.",
  },
  {
    q: "Can I use the address for GST registration?",
    a: "Virtual office members commonly use the Basavanagudi address for GST and ROC paperwork. Confirm current documentation requirements with our team before you apply. We do not guarantee registration approval.",
  },
  {
    q: "Can I book a meeting room?",
    a: "Yes. Rooms for about 4 to 12 people are booked by the hour, with a screen and whiteboard. Send your date, time and headcount. Cancel at least 24 hours before for a full refund.",
  },
  {
    q: "Can I visit before booking?",
    a: "Yes. Schedule a free private tour online, WhatsApp +91 70227 80310, or visit the Basavanagudi centre.",
  },
  {
    q: "How do I reach Spacio from Jayanagar?",
    a: "Spacio is a short ride from Jayanagar into Basavanagudi via N.A.T. Road / Gandhi Bazaar. Autos, cabs and BMTC buses connect the neighbourhoods throughout the day.",
  },
  {
    q: "What are the operating hours?",
    a: "Cabin and dedicated-desk members have 24/7 access. Day-pass guests work 9 AM–7 PM. We are open on Sundays. Visit tours are arranged by appointment.",
  },
  {
    q: "How can I enquire about membership?",
    a: "WhatsApp +91 70227 80310, book a free tour at spacioworkspace.com/book-tour, or visit the Basavanagudi centre. Our team shares current plans and availability.",
  },
];

/** The questions buyers raise before they commit. Add an answer only when the centre has confirmed it. */
export const BUYING_FAQS: { q: string; a: string }[] = [
  {
    q: "Is ₹8,500 the final price for a cabin?",
    a: "It is the starting price for a solo cabin. The exact figure depends on which cabin is free. Ask for a quote and we will show GST and any deposit.",
  },
  {
    q: "Do I get my deposit back?",
    a: "Yes. It is refundable when you leave, once dues are cleared and keys and access cards are returned. Refunds take 14 to 21 business days.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "Cabins and desks are monthly memberships, not a commercial lease. Ask us about notice before you join.",
  },
  {
    q: "Our team is not one, three or six people. Can you fit us?",
    a: "We list solo, 3-seater and 6-seater cabins. Tell us your team size and start date, and we will tell you what we can do.",
  },
  {
    q: "Can I really come in at night or on a Sunday?",
    a: "Yes. Cabin and desk members have 24/7 access, and we are open on Sundays. Day passes run from 9 AM to 7 PM.",
  },
  {
    q: "Can I try it before I commit?",
    a: "Yes. Take a free tour, or work here for a day for ₹200.",
  },
];

export const LOCATION_FAQS: { q: string; a: string }[] = [
  SITE_FAQS[0],
  {
    q: "What workspace plans are available in Basavanagudi?",
    a: "Private cabins, dedicated desks, meeting rooms by the hour, day passes, and a virtual office address for GST and mail.",
  },
  {
    q: "How do I get to Spacio Workspace?",
    a: "BMTC stops are a two to three minute walk away, on N.A.T. Road and Gandhi Bazaar. By auto or cab, ask for Sree Devi Complex, N.A.T. Road. Call us and we will guide you from the nearest metro station.",
  },
  {
    q: "Who is this coworking space for?",
    a: "Professionals, consultants, startups and small teams who want a South Bengaluru office with private cabins or a dedicated desk.",
  },
  SITE_FAQS[9],
  SITE_FAQS[10],
];

export const PRICING_FAQS = [
  {
    q: "How much does coworking cost at Spacio Workspace in Basavanagudi?",
    a: `${PLANS.filter((plan) => plan.price)
      .map((plan) => `${plan.name}: ${priceInText(plan.id)}`)
      .join(". ")}. Meeting rooms are quoted for your date, time and headcount.`,
  },
  {
    q: "How do I get membership details?",
    a: "WhatsApp +91 70227 80310 or book a free tour. Our team shares current membership options and availability based on what you need.",
  },
  {
    q: "Are there hidden fees?",
    a: "Ask for your exact quote before you pay. It will show the plan price, GST and any deposit. The deposit is refundable when you leave, once dues are cleared and keys and access cards are returned.",
  },
  {
    q: "Can I try Spacio before taking a monthly plan?",
    a: "Yes. Use a day pass (9 AM–7 PM) or book a free tour at the Basavanagudi centre before choosing a desk or cabin.",
  },
];

export const GALLERY_IMAGES = [
  { src: "/images/building-exterior-sree-devi-complex.jpg", alt: "Sree Devi Complex exterior, Spacio Workspace Basavanagudi" },
  { src: "/images/solo-cabin-workspace.jpg", alt: "Solo private cabin at Spacio Workspace Basavanagudi" },
  { src: "/images/3-seater-cabin-orange-screens.jpg", alt: "3-seater cabin at Spacio Workspace Basavanagudi" },
  { src: "/images/6-seater-cabin-workspace.jpg", alt: "6-seater cabin at Spacio Workspace Basavanagudi" },
  { src: "/images/meeting-room-frosted-glass.jpg", alt: "Meeting room at Spacio Workspace Basavanagudi" },
  { src: "/images/office-corridor-glass-partitions.jpg", alt: "Office corridor at Spacio Workspace Basavanagudi" },
  { src: "/images/workspace-orange-screens.jpg", alt: "Workspace with privacy screens at Spacio Workspace" },
  { src: "/og-image.jpg", alt: "Spacio Workspace coworking space in Basavanagudi, Bengaluru" },
];

/** "₹200 a day", "From ₹8,500 a month", or "Price on enquiry" when no price is set. */
export function priceLabel(plan: Plan): string {
  if (!plan.price) return "Price on enquiry";
  const { amount, per, from } = plan.price;
  return `${from ? "From " : ""}₹${amount.toLocaleString("en-IN")} ${per === "hour" ? "an" : "a"} ${per}`;
}

/** Same as priceLabel, for use mid-sentence: "from ₹8,500 a month". */
export function priceInText(planId: string): string {
  const plan = getPlan(planId);
  return plan ? priceLabel(plan).replace(/^(From|Price)/, (word) => word.toLowerCase()) : "";
}

/** Buying question for plans with a public price. */
export function priceFaq(plan: Plan): { q: string; a: string } | null {
  if (!plan.price) return null;
  return {
    q: `How much does a ${plan.name.toLowerCase()} cost at Spacio?`,
    a: `${plan.name}: ${priceInText(plan.id)} at our Basavanagudi centre. Call or WhatsApp +91 70227 80310 to confirm availability, GST and any deposit.`,
  };
}

export function getPlan(id: string) {
  return PLANS.find((plan) => plan.id === id);
}

export function getAllVideoTours() {
  return [
    OVERVIEW_VIDEO_TOUR,
    ...PLANS.filter((plan) => plan.videoTour !== OVERVIEW_VIDEO_TOUR.src).map((plan) => ({
      id: plan.id,
      title: `${plan.name} tour`,
      description: plan.description,
      src: plan.videoTour,
      poster: plan.image,
      path: plan.path,
    })),
  ];
}
