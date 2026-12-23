"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/schema";

const LABELS: Record<string, string> = {
  about: "About",
  workspaces: "Workspaces",
  pricing: "Prices",
  basavanagudi: "Basavanagudi",
  jayanagar: "Near Jayanagar",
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
  "thank-you": "Thank you",
  "private-cabins-bangalore": "Private cabins",
  "day-pass-bangalore": "Day pass",
  "meeting-rooms-bangalore": "Meeting rooms",
  "virtual-office-bangalore": "Virtual office",
  "pricing-bangalore": "Prices",
};

export function Breadcrumbs() {
  const pathname = usePathname() || "/";
  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const crumbs = [
    { name: "Home", path: "/" },
    ...segments
      .map((segment, index) => ({
        name: LABELS[segment] ?? segment.replace(/-/g, " "),
        path: `/${segments.slice(0, index + 1).join("/")}`,
      }))
      // There is no /locations index page, so do not link to it.
      .filter((crumb) => crumb.path !== "/locations"),
  ];

  return (
    <nav aria-label="Breadcrumb" className="bg-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="mx-auto flex max-w-7xl flex-wrap gap-x-2 gap-y-1 px-4 py-4 sm:px-6 text-sm text-neutral-600">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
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
