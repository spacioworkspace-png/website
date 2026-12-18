import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";

export const metadata = pageMeta({
  title: "Office Space Basavanagudi | Cabins, Desks & Rooms",
  description:
    "Office space in Basavanagudi with private cabins, dedicated desks, meeting rooms, virtual office and day pass at Spacio Workspace.",
  path: "/workspaces",
  keywords: [...SEO_KEYWORDS.workspaces],
});

export default function WorkspacesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
