import { FaqSection } from "@/components/FaqSection";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { SITE_FAQS } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Spacio Workspace | Basavanagudi, Bangalore",
  description:
    "Call or WhatsApp +91 70227 80310 about a cabin, desk, meeting room or virtual office at Spacio Workspace, N.A.T. Road, Basavanagudi.",
  path: "/contact",
  keywords: [...SEO_KEYWORDS.location],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <FaqSection
        items={[SITE_FAQS[0], SITE_FAQS[1], SITE_FAQS[9]]}
        title="How to reach Spacio"
      />
    </>
  );
}
