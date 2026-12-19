import { GuideLayout } from "@/components/GuideLayout";
import { pageMeta } from "@/lib/seo";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Virtual Office for GST in Bangalore: What to Confirm",
  description:
    "What to check before using a virtual office address for GST or ROC in Bangalore: documents, plan term and mail handling. Approval rests with the authorities.",
  path: "/guides/virtual-office-gst-bangalore",
  ogImage: "/images/building-exterior-sree-devi-complex.jpg",
  ogAlt: "Spacio Workspace building in Basavanagudi, Bengaluru",
});

export default function VirtualOfficeGstGuide() {
  return (
    <GuideLayout
      eyebrow="Guide · Virtual office"
      title="Virtual office for GST registration in Bangalore: what to confirm before you apply"
      intro="A virtual office gives your business a professional address without renting a desk or cabin. Many businesses use one for GST, ROC and correspondence. Requirements change, so this guide covers what to check, not a promise of approval."
      sections={[
        {
          heading: "What a virtual office is",
          paragraphs: [
            "At Spacio Workspace the virtual office is an annual plan. It gives your business an address at No. 7, Sree Devi Complex, N.A.T. Road, Gandhi Bazaar, Basavanagudi, Bengaluru 560004, plus mail handling.",
            "It does not include a desk. If you also want somewhere to work, ask about a day pass or a dedicated desk.",
          ],
        },
        {
          heading: "Documents to confirm first",
          paragraphs: [
            "The papers involved can include a NOC, an agreement and utility references where applicable. The exact set can change, so confirm the current list with the Spacio team before you apply.",
          ],
        },
        {
          heading: "What Spacio provides, and what it does not",
          bullets: [
            "Spacio provides the business address, mail handling and documentation guidance.",
            "GST and ROC decisions are made by the authorities. Spacio does not guarantee approval.",
            "Plan details, the document list and renewal terms are shared on enquiry.",
          ],
        },
        {
          heading: "Questions to ask before you sign up",
          bullets: [
            "What is the address for: GST, ROC or business correspondence?",
            "What is the plan term and how does renewal work?",
            "How is incoming mail handled and how will you be told about it?",
            "Do you also need a workspace on some days?",
          ],
          link: { href: "/workspaces/virtual-office", label: "See the virtual office plan" },
        },
      ]}
      whatsappMessage={WA.virtualOffice}
      related={[
        { href: "/guides/choose-a-workspace-plan", label: "Choosing a plan" },
        { href: "/pricing", label: "All membership options" },
        { href: "/locations/south-bangalore", label: "Coworking in South Bangalore" },
      ]}
    />
  );
}
