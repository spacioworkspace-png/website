import { CabinDeskCompare } from "@/components/CabinDeskCompare";
import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { priceInText } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Private Cabin Office Space in Bangalore | Basavanagudi",
  description:
    `Private cabins for 1, 3 or 6 people in Basavanagudi, South Bangalore, ${priceInText("solo-cabin")}. Lockable, 24/7 access, 1Gbps internet. Book a free tour.`,
  path: "/workspaces/solo-cabin",
  keywords: [...SEO_KEYWORDS.privateCabin],
  ogImage: "/images/solo-cabin-workspace.jpg",
  ogAlt: "Solo private cabin at Spacio Workspace Basavanagudi",
});

export default function SoloCabinPage() {
  return (
    <ServicePageShell
      planId="solo-cabin"
      eyebrow="Private Cabins · 1, 3 and 6 seats"
      title="Private cabin office space in Basavanagudi, Bangalore"
      tagline="Your own space to focus, build and grow."
      lead="Lockable cabins for one, three or six people near Gandhi Bazaar, on a monthly membership instead of a long commercial lease. This page covers the solo cabin and compares all three sizes."
      heroImage="/images/solo-cabin-workspace.jpg"
      heroImageAlt="Solo private cabin interior at Spacio Workspace"
      trackingLocation="solo-cabin-hero"
      whatsappMessage={WA.privateCabin}
      highlights={["Enclosed cabin", "24/7 member access", "Limited availability"]}
      features={[
        { title: "Private enclosure", description: "A lockable cabin for confidential calls and uninterrupted focus." },
        { title: "Ergonomic setup", description: "Thoughtful furniture for long working days." },
        { title: "1Gbps internet", description: "Reliable connectivity for video, code and file transfers." },
        { title: "24/7 member access", description: "Secure entry for cabin members around the clock." },
        { title: "Personal storage", description: "Space to keep essentials inside your cabin." },
        { title: "Client-ready", description: "A composed room when someone visits you at Spacio." },
      ]}
      storyTitle="Privacy when your work demands it."
      storyBody={[
        "Solo cabins are designed for people who need a door — not just a desk. Work, take calls and host brief visitor conversations in a quiet enclosed room.",
        "Also explore 3-seater and 6-seater cabins if you work with partners or a small team.",
      ]}
      storyBullets={[
        "Enclosed 1-person cabin at Basavanagudi",
        "High-speed internet and member access",
        "Tour recommended before you decide",
      ]}
      storyImage="/images/hero-solo-cabin.jpg"
      storyImageAlt="Premium solo cabin workspace at Spacio"
      termsTitle="Check cabin availability"
      termsBody="The final price depends on the cabin. Cabins are limited, so ask us what is free now and when you could move in."
      termsFacts={["Solo cabin", "24/7 access", "1Gbps internet", "Basavanagudi"]}
      audiences={[
        { title: "Founders", description: "Build with focus while staying close to South Bengaluru networks." },
        { title: "Consultants & CAs", description: "Confidential conversations without a café backdrop." },
        { title: "Independent professionals", description: "A serious private office without a long commercial lease." },
      ]}
      ctaTitle="Interested in a private cabin?"
      ctaBody="WhatsApp us for availability, or schedule a private tour of the centre."
      related={[
        { href: "/workspaces/three-seater-cabin", label: "3-seater cabin" },
        { href: "/workspaces/six-seater-cabin", label: "6-seater cabin" },
        { href: "/workspaces/dedicated-desks", label: "Dedicated desks" },
      ]}
      optionIds={["solo-cabin", "three-seater-cabin", "six-seater-cabin"]}
      afterVideo={<CabinDeskCompare />}
    />
  );
}
