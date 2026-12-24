import { CabinDeskCompare } from "@/components/CabinDeskCompare";
import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Dedicated Desks in Basavanagudi, Bangalore | Spacio",
  description:
    "Your own desk and locker in Basavanagudi for ₹4,000 a month, with 24/7 access and 1 Gbps internet. Visit first or try a ₹200 day pass.",
  path: "/workspaces/dedicated-desks",
  keywords: [...SEO_KEYWORDS.dedicatedDesk],
  ogImage: "/images/workspace-orange-screens.jpg",
  ogAlt: "Dedicated desks at Spacio Workspace Basavanagudi",
});

export default function DedicatedDesksPage() {
  return (
    <ServicePageShell
      planId="dedicated-desks"
      eyebrow="Dedicated desks in Basavanagudi, Bangalore"
      title="A desk in Basavanagudi that is yours every morning"
      lead="Your own desk and locker, with access at any hour."
      heroImage="/images/workspace-orange-screens.jpg"
      heroImageAlt="Marble-topped desks with orange screens beside frosted glass cabins"
      trackingLocation="dedicated-desks-hero"
      whatsappMessage={WA.dedicatedDesk}
      main="Check desk availability"
      second={{"href": "/workspaces/day-pass", "label": "Try a day first, ₹200"}}
      bodyTitle="Less than a day pass"
      body={["Your setup stays put. Lock your things away. Come back tomorrow and carry on.", "Spread over 30 days, that is about ₹133 a day, less than our ₹200 day pass. If you come in more than 20 days a month, the desk costs less."]}
      included={["Your own assigned desk", "A locker", "24/7 access with secure entry", "1 Gbps internet", "Monthly membership"]}
      note={{"title": "Good to know:", "text": "The desk is in a shared area. If you spend most of the day on calls, look at a solo cabin."}}
      quoteId="desk"
      form={{"heading": "Ask which desks are free", "text": "Tell us when you want to start. You can sit at the desk before you decide.", "need": "Dedicated desk", "hint": "For example: from Monday"}}
      related={[{"href": "/workspaces/solo-cabin", "label": "Private cabins"}, {"href": "/workspaces/day-pass", "label": "Day pass"}, {"href": "/workspaces/virtual-office", "label": "Virtual office"}]}
    >
      <CabinDeskCompare />
    </ServicePageShell>
  );
}
