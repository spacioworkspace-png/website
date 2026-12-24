import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";

export const metadata: Metadata = pageMeta({
  title: "Gallery | Office Space & Private Cabins Basavanagudi",
  description:
    "Real photos and short video tours of the private cabins, desks, meeting rooms and shared areas at Spacio Workspace, Basavanagudi.",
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
