import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Virtual Office in Bangalore | Basavanagudi GST Address",
  description:
    "A Basavanagudi business address with mail handling for ₹15,000 a year. Ask for the document list for GST and company registration first.",
  path: "/workspaces/virtual-office",
  keywords: [...SEO_KEYWORDS.virtualOffice],
  ogImage: "/images/building-exterior-sree-devi-complex.jpg",
  ogAlt: "Sree Devi Complex, the building behind the Spacio Workspace virtual office address",
});

export default function VirtualOfficePage() {
  return (
    <ServicePageShell
      planId="virtual-office"
      eyebrow="Virtual office in Basavanagudi, Bangalore"
      title="A Basavanagudi business address you can actually visit"
      lead="A real workplace on N.A.T. Road, with your mail handled."
      heroImage="/images/building-exterior-sree-devi-complex.jpg"
      heroImageAlt="Sree Devi Complex on N.A.T. Road, Basavanagudi"
      trackingLocation="virtual-office-hero"
      whatsappMessage={WA.virtualOffice}
      main="Get the document list"
      bodyTitle="More than a line on a letterhead"
      body={["Use the address for business letters, invoices and registration paperwork. Come and see the building first. Your bank, clients and officials can find it too."]}
      included={["Business address: Basavanagudi, Bengaluru 560004", "Your post received at the centre", "Help with the paperwork for GST and company registration", "Desks, day passes and meeting rooms in the same building"]}
      steps={{"title": "How it works", "items": ["Tell us your business type and what you need the address for.", "We send the document list before you pay.", "Check it with your accountant, then go ahead."]}}
      note={{"title": "Please note:", "text": "GST and company registration are approved by the authorities, so no provider can guarantee the result. We can make sure you have our papers in order."}}
      quoteId="people"
      form={{"heading": "Get the document list", "text": "Tell us your business type and what the address is for. We will send the list before you pay anything.", "need": "Virtual office", "hint": "For example: private limited company, GST registration"}}
      related={[{"href": "/workspaces/meeting-rooms", "label": "Meeting rooms"}, {"href": "/workspaces/day-pass", "label": "Day pass"}, {"href": "/workspaces/dedicated-desks", "label": "Dedicated desks"}]}
    />
  );
}
