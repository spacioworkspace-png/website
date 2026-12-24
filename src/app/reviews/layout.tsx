import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Spacio Workspace Reviews | 4.9 on Google, Basavanagudi",
  description:
    "Read what members say about Spacio Workspace in Basavanagudi, rated 4.9 on Google from 120 reviews. Watch member videos, then visit us.",
  path: "/reviews",
});

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
