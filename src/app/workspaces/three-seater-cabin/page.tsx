import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "3-Seater Office Cabin in Basavanagudi from ₹16,000 | Spacio",
  description:
    "A lockable office for up to three people in Basavanagudi, from ₹16,000 a month. 24/7 access and 1 Gbps internet. Check if a cabin is free.",
  path: "/workspaces/three-seater-cabin",
  keywords: [...SEO_KEYWORDS.privateCabin],
  ogImage: "/images/3-seater-cabin-orange-screens.jpg",
  ogAlt: "3-seater private cabin at Spacio Workspace Basavanagudi",
});

export default function ThreeSeaterCabinPage() {
  return (
    <ServicePageShell
      planId="three-seater-cabin"
      selector={[
        { href: "/workspaces/solo-cabin", label: "For one" },
        { href: "/workspaces/three-seater-cabin", label: "Up to three", current: true },
        { href: "/workspaces/six-seater-cabin", label: "Up to six" },
      ]}
      eyebrow="Private cabins at Spacio Workspace"
      title="3-seater office cabin in Basavanagudi, Bangalore"
      lead="One lockable room for co-founders, a small practice or a partner team. About ₹5,333 a seat."
      heroImage="/images/3-seater-cabin-orange-screens.jpg"
      heroImageAlt="Cabin with a long white desk, green screens and three chairs"
      trackingLocation="three-seater-cabin-hero"
      whatsappMessage={WA.threeSeater}
      main="Check 3-seater availability"
      second={{"href": "/book-tour", "label": "Book a private tour"}}
      bodyTitle="Three of you, one door"
      body={["Enough room to work side by side and talk freely, without sharing a floor with strangers or signing a long commercial lease."]}
      included={["A lockable cabin for up to three", "24/7 access with secure entry", "1 Gbps internet", "Monthly membership"]}
      quoteId="people"
      form={{"heading": "Is a 3-seater free?", "text": "The final price depends on the cabin. Tell us when you want to start.", "need": "3-seater cabin", "hint": "For example: from the first of next month"}}
      related={[{"href": "/workspaces/solo-cabin", "label": "All cabin sizes"}, {"href": "/workspaces/dedicated-desks", "label": "Dedicated desks"}, {"href": "/workspaces/meeting-rooms", "label": "Meeting rooms"}]}
    />
  );
}
