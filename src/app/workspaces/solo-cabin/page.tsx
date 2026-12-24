import { CabinCompare } from "@/components/service/CabinCompare";
import { CabinDeskCompare } from "@/components/CabinDeskCompare";
import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Private Cabin Office Space in Bangalore | Basavanagudi",
  description:
    "Lockable private cabins in Basavanagudi for one, three or six people, from ₹8,500 a month. 24/7 member access and 1 Gbps internet. Check availability.",
  path: "/workspaces/solo-cabin",
  keywords: [...SEO_KEYWORDS.privateCabin],
  ogImage: "/images/solo-cabin-workspace.jpg",
  ogAlt: "Solo private cabin at Spacio Workspace Basavanagudi",
});

export default function SoloCabinPage() {
  return (
    <ServicePageShell
      planId="solo-cabin"
      selector={[
        { href: "/workspaces/solo-cabin", label: "For one", current: true },
        { href: "/workspaces/three-seater-cabin", label: "Up to three" },
        { href: "/workspaces/six-seater-cabin", label: "Up to six" },
      ]}
      eyebrow="Private cabin office space in Basavanagudi, Bangalore"
      title="Private cabins in Basavanagudi, for one to six people"
      lead="A door that locks, room to think, and access at any hour."
      heroImage="/images/office-corridor-glass-partitions.jpg"
      heroImageAlt="Corridor of glass-walled private cabins under a lit wooden ceiling"
      trackingLocation="solo-cabin-hero"
      whatsappMessage={WA.soloCabin}
      main="Check cabin availability"
      second={{"href": "/book-tour", "label": "Book a private tour"}}
      bodyTitle="What a door gives you"
      body={["A cabin gives you what an open floor cannot: a confidential call, a client meeting without an audience, and work left on the desk overnight.", "Founders, consultants and chartered accountants take a solo cabin. Co-founders and small teams take a larger one."]}
      included={["A lockable glass cabin", "A full-size desk and a high-back chair", "24/7 access with secure entry", "1 Gbps internet", "Meeting rooms on site, booked by the hour"]}
      note={{"title": "Another team size?", "text": "Are you two, four, five or more? Tell us your number and start date, and we will tell you what we can do."}}
      quoteId="quiet"
      form={{"heading": "Ask which cabins are free", "text": "The final price depends on the cabin. Tell us how many of you there are and when you want to start.", "need": "Solo cabin"}}
      related={[{"href": "/workspaces/dedicated-desks", "label": "Dedicated desks"}, {"href": "/workspaces/meeting-rooms", "label": "Meeting rooms"}, {"href": "/workspaces/virtual-office", "label": "Virtual office"}]}
    >
      <CabinCompare />
      <CabinDeskCompare />
    </ServicePageShell>
  );
}
