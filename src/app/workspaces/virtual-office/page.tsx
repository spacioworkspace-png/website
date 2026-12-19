import Link from "next/link";
import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Virtual Office Bangalore | GST Address in Basavanagudi",
  description:
    "Business address in Basavanagudi, Bengaluru with mail handling and documentation guidance for GST and ROC. Approval rests with the authorities.",
  path: "/workspaces/virtual-office",
  keywords: [...SEO_KEYWORDS.virtualOffice],
  ogImage: "/images/building-exterior-sree-devi-complex.jpg",
  ogAlt: "Spacio Workspace building for virtual office address in Basavanagudi",
});

export default function VirtualOfficePage() {
  return (
    <ServicePageShell
      planId="virtual-office"
      eyebrow="Virtual Office · Basavanagudi"
      title="A professional business presence, wherever you work."
      lead="Use Spacio’s Basavanagudi address for business correspondence and documentation support, with mail handling. We help you understand paperwork requirements — GST registration approval is decided by the authorities, not by Spacio."
      heroImage="/images/building-exterior-sree-devi-complex.jpg"
      heroImageAlt="Sree Devi Complex exterior — Spacio Workspace Basavanagudi"
      trackingLocation="virtual-office-hero"
      whatsappMessage={WA.virtualOffice}
      highlights={["Basavanagudi address", "Mail handling", "Documentation guidance"]}
      features={[
        { title: "Business address", description: "A recognised Basavanagudi centre address for correspondence and filings." },
        { title: "Mail handling", description: "Incoming mail managed with clear processes explained at enrolment." },
        { title: "Documentation support", description: "Guidance on typical papers such as NOC, utility references and agreements where applicable." },
        { title: "Transparent process", description: "We explain what we can provide — and what government departments decide." },
        { title: "Renewal clarity", description: "Renewal steps and timelines are shared when you enquire." },
        { title: "Optional workspace access", description: "Ask about day pass or desk options if you also need a place to work." },
      ]}
      storyTitle="Useful for GST, ROC and everyday business presence."
      storyBody={[
        "Many members use the Spacio address for GST and ROC-related paperwork. Requirements change — confirm the current document set with our team before you apply.",
        "Spacio does not guarantee GST registration approval. We provide address and documentation support; statutory decisions rest with the authorities.",
      ]}
      storyBullets={[
        "Basavanagudi, Bengaluru 560004 business address",
        "Mail handling for virtual office members",
        "Eligibility and documents explained case by case",
      ]}
      storyImage="/images/spacio-sign-green-wall.jpg"
      storyImageAlt="Spacio Workspace signage in Basavanagudi"
      termsTitle="Plan details on enquiry"
      termsBody="Virtual office inclusions, documentation lists and renewal terms are shared privately. Enquire on WhatsApp for the current plan."
      termsFacts={[
        "Address: Gandhi Bazaar, Basavanagudi",
        "Mail handling included",
        "GST approval not guaranteed",
        "Documents confirmed before you apply",
      ]}
      audiences={[
        { title: "Founders & startups", description: "Need a credible Bengaluru address without leasing an office yet." },
        { title: "Consultants & freelancers", description: "Want a professional footprint for invoices and registrations." },
        { title: "Remote businesses", description: "Operate elsewhere but need a South Bengaluru correspondence base." },
      ]}
      ctaTitle="Need a Basavanagudi business address?"
      ctaBody="Chat with our team about virtual office options, documents and next steps."
      featuresHeading="What the virtual office includes"
      audiencesHeading="Who the virtual office suits"
      howItWorks={[
        { title: "Tell us what you need", description: "Let us know whether the address is for GST, ROC or business correspondence." },
        { title: "Review the documents", description: "We explain the current document set — such as NOC and agreement — before you apply." },
        { title: "Apply with the authorities", description: "Registration decisions rest with the authorities. Spacio does not guarantee approval." },
      ]}
      afterVideo={
        <section className="py-16 md:py-20 bg-white" aria-labelledby="vo-checklist-heading">
          <div className="mx-auto max-w-3xl px-4">
            <h2 id="vo-checklist-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Before you apply: a short checklist
            </h2>
            <p className="text-neutral-700 leading-relaxed mb-6">
              A virtual office gives your business a business address at Spacio in Basavanagudi, Bengaluru 560004,
              plus mail handling. It does not include a desk — add a day pass or dedicated desk if you also want to work
              here. Confirm these points with our team first:
            </p>
            <ul className="space-y-3 text-neutral-700">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>What the address is for — GST, ROC or business correspondence — so we can explain the right papers.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>The current document set, such as a NOC, an agreement and utility references where applicable.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>The plan term and renewal steps. The virtual office is an annual plan.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>How incoming mail is handled, which is explained when you enrol.</span>
              </li>
            </ul>
            <p className="mt-6 text-sm text-neutral-600">
              Registration decisions rest with the authorities. Spacio provides the address and documentation support and
              does not guarantee approval.
            </p>
            <p className="mt-4 text-neutral-700 leading-relaxed">
              Your business does not need to be based in Basavanagudi to use the address. Businesses elsewhere in
              Bengaluru can use it for correspondence. Read our{" "}
              <Link href="/guides/virtual-office-gst-bangalore" className="font-semibold text-primary hover:underline">
                guide to using a virtual office for GST in Bangalore
              </Link>{" "}
              for what to confirm before you apply.
            </p>
          </div>
        </section>
      }
      related={[
        { href: "/workspaces/day-pass", label: "Day pass" },
        { href: "/workspaces/dedicated-desks", label: "Dedicated desks" },
        { href: "/book-tour", label: "Book a tour" },
      ]}
    />
  );
}
