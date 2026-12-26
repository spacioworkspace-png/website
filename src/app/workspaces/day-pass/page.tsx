import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { STUDENT_DAY_PASS } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Coworking Day Pass in Bangalore, ₹200 a day | Spacio",
  description:
    "A seat in Basavanagudi from 9 AM to 7 PM for ₹200, with fast internet, tea and coffee. Message us on WhatsApp to confirm a seat for today.",
  path: "/workspaces/day-pass",
  keywords: [...SEO_KEYWORDS.dayPass],
  ogImage: "/images/workspace-green-screens.jpg",
  ogAlt: "Day pass coworking space in Basavanagudi",
});

export default function DayPassPage() {
  return (
    <ServicePageShell
      planId="day-pass"
      eyebrow="Coworking day pass in Basavanagudi, Bangalore"
      title="A proper office for the day, ₹200"
      lead="A seat, fast internet, tea and coffee, from 9 AM to 7 PM."
      heroImage="/images/workspace-yellow-green-walls.jpg"
      heroImageAlt="Glass-walled cabins in the shared workspace"
      trackingLocation="day-pass-hero"
      whatsappMessage={WA.dayPass}
      main="Get a seat for today"
      mainOnWhatsApp
      bodyTitle="Here by mid-morning"
      body={["For a day between offices, a visit to South Bengaluru, or a deadline that home will not let you meet."]}
      included={["A seat from 9 AM to 7 PM", "1 Gbps internet", "Tea and coffee", "Printing on request", "Shared areas"]}
      steps={{"title": "How it works", "items": ["Message us on WhatsApp with the day you want.", "We confirm your seat.", "Arrive any time after 9 AM."]}}
      note={{"title": "Good to know:", "text": `Students aged 18 or over pay ₹${STUDENT_DAY_PASS} a day. Day passes are not refundable, so check the date before you pay.`}}
      quoteId="internet"
      form={{"heading": "Coming another day?", "text": "Send us the date and we will confirm your seat.", "need": "Day pass", "hint": "For example: this Thursday, two people"}}
      related={[{"href": "/students", "label": "For students"}, {"href": "/workspaces/dedicated-desks", "label": "Dedicated desks"}, {"href": "/workspaces/meeting-rooms", "label": "Meeting rooms"}, {"href": "/workspaces/solo-cabin", "label": "Private cabins"}]}
    />
  );
}
