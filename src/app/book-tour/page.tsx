import { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { BookTourForm } from "@/components/BookTourForm";
import { FaqSection } from "@/components/FaqSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { SITE_FAQS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Book a Free Coworking Tour in Basavanagudi | Spacio",
  description:
    "See the cabins, desks and meeting rooms before you decide. Tours of Spacio Workspace, Basavanagudi are free and take 15 to 20 minutes.",
  path: "/book-tour",
  keywords: [...SEO_KEYWORDS.location, "book coworking tour Basavanagudi"],
});

export default function BookTourPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Free coworking tour in Basavanagudi"
        title="Book a private tour"
        text="Fifteen to twenty minutes, free, at your pace. Choose a time and we will confirm it by phone or WhatsApp."
      />
      <div className="mx-auto max-w-7xl px-4 pb-14 md:pb-20">
        <BookTourForm />
      </div>
      <PublicTransportSection />
      <FaqSection items={[SITE_FAQS[8], SITE_FAQS[0], SITE_FAQS[10]]} title="Before you visit" />
    </div>
  );
}
