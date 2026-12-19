"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

const LABELS: Record<string, string> = {
  about: "About",
  workspaces: "Workspaces",
  pricing: "Membership",
  locations: "Locations",
  basavanagudi: "Basavanagudi",
  jayanagar: "Near Jayanagar",
  "south-bangalore": "South Bangalore",
  "choose-a-workspace-plan": "Choosing a plan",
  "virtual-office-gst-bangalore": "Virtual office for GST",
  gallery: "Gallery",
  reviews: "Reviews",
  contact: "Contact",
  "book-tour": "Book a tour",
  "solo-cabin": "Solo cabin",
  "three-seater-cabin": "3-seater cabin",
  "six-seater-cabin": "6-seater cabin",
  "dedicated-desks": "Dedicated desks",
  "day-pass": "Day pass",
  "meeting-rooms": "Meeting rooms",
  "virtual-office": "Virtual office",
  privacy: "Privacy",
  terms: "Terms",
  refund: "Refund",
};

export function Breadcrumbs() {
  const pathname = usePathname() || "/";
  if (pathname === "/") return null;

  // "/locations" is only a path prefix (no page exists there), so it is not a breadcrumb step.
  const segments = pathname.split("/").filter(Boolean);
  const NON_PAGE_SEGMENTS = new Set(["locations", "guides"]);
  const crumbs = [
    { name: "Home", path: "/" },
    ...segments
      .map((segment, index) => ({
        segment,
        name: LABELS[segment] ?? segment.replace(/-/g, " "),
        path: `/${segments.slice(0, index + 1).join("/")}`,
      }))
      .filter(({ segment }) => !NON_PAGE_SEGMENTS.has(segment))
      .map(({ name, path }) => ({ name, path })),
  ];

  return (
    <nav aria-label="Breadcrumb" className="border-b border-neutral-100 bg-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="mx-auto flex max-w-7xl flex-wrap gap-1 px-4 py-3 text-sm text-neutral-600">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? (
                <span className="font-medium text-neutral-900" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="hover:text-primary">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
