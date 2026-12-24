import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";

export const metadata = pageMeta({
  title: "About Spacio Workspace | Coworking in South Bangalore",
  description:
    "An independent coworking space on N.A.T. Road, Basavanagudi. Meet the team, see the rooms and learn how we look after the people who work here.",
  path: "/about",
  keywords: [...SEO_KEYWORDS.location, ...SEO_KEYWORDS.workspaces],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
