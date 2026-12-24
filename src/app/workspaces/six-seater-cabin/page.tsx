import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "6-Seater Office Cabin in Basavanagudi from ₹26,000 | Spacio",
  description:
    "A private team office for up to six in Basavanagudi, from ₹26,000 a month, about ₹4,333 a seat. No long commercial lease. Check availability.",
  path: "/workspaces/six-seater-cabin",
  keywords: [...SEO_KEYWORDS.privateCabin],
  ogImage: "/images/6-seater-cabin-workspace.jpg",
  ogAlt: "6-seater private cabin at Spacio Workspace Basavanagudi",
});

export default function SixSeaterCabinPage() {
  return (
    <ServicePageShell
      planId="six-seater-cabin"
      selector={[
        { href: "/workspaces/solo-cabin", label: "For one" },
        { href: "/workspaces/three-seater-cabin", label: "Up to three" },
        { href: "/workspaces/six-seater-cabin", label: "Up to six", current: true },
      ]}
      eyebrow="Private cabins at Spacio Workspace"
      title="6-seater office cabin in Basavanagudi, Bangalore"
      lead="A private room for a team that works together every day. About ₹4,333 a seat, close to the price of a single desk."
      heroImage="/images/6-seater-cabin-workspace.jpg"
      heroImageAlt="Team cabin with six chairs and orange desk screens"
      trackingLocation="six-seater-cabin-hero"
      whatsappMessage={WA.sixSeater}
      main="Check 6-seater availability"
      second={{"href": "/book-tour", "label": "Book a private tour"}}
      bodyTitle="Your team, in one room"
      body={["Plan, build and argue behind your own door. When clients visit, book one of the meeting rooms here."]}
      included={["A lockable cabin for up to six", "24/7 access with secure entry", "1 Gbps internet", "Monthly membership"]}
      quoteId="people"
      form={{"heading": "Is a 6-seater free?", "text": "The final price depends on the cabin. Tell us your team size and when you want to start.", "need": "6-seater cabin", "hint": "For example: five of us, from March"}}
      related={[{"href": "/workspaces/solo-cabin", "label": "All cabin sizes"}, {"href": "/workspaces/meeting-rooms", "label": "Meeting rooms"}, {"href": "/workspaces/dedicated-desks", "label": "Dedicated desks"}]}
    />
  );
}
