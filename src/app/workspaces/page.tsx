import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqSection } from "@/components/FaqSection";
import { PageIntro } from "@/components/PageIntro";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { WorkspaceChooser } from "@/components/home/WorkspaceChooser";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { SITE_FAQS } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Coworking & Office Space Plans in Basavanagudi | Spacio",
  description:
    "Compare private cabins, dedicated desks, day passes, meeting rooms and a virtual office in Basavanagudi. See prices and check what is free.",
  path: "/workspaces",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function WorkspacesPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Coworking and office space in Basavanagudi, Bangalore"
        title="Find the workspace that fits how you work"
        text="Some people need a door that locks. Some need the same desk each morning. Some need a good chair until 7 PM. Start with your situation."
      >
        <a href="#enquire" className="btn-main">
          Check availability
        </a>
        <Link href="/pricing" className="btn-line">
          Compare prices
        </Link>
      </PageIntro>
      <WorkspaceChooser origin="workspaces" heading="Start with your situation" />
      <PlanVideoSection />
      <FaqSection items={[SITE_FAQS[2], SITE_FAQS[3], SITE_FAQS[4]]} title="Choosing a workspace" />
      <EnquirySection
        heading="Ask what is free"
        text="Tell us how many of you there are and when you want to start. We will tell you what fits and what it costs."
        button="Check availability"
        trackingLocation="workspaces"
        whatsappMessage={WA.general}
      />
    </div>
  );
}
