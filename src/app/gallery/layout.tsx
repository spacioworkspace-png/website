import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";

export const metadata: Metadata = pageMeta({
  title: "Photos of Spacio Workspace | Cabins, Desks & Meeting Rooms",
  description:
    "See the private cabins, dedicated desks, meeting rooms and common areas at Spacio Workspace in Basavanagudi, Bengaluru, before you visit.",
  path: "/gallery",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
