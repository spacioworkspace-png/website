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
  students: "For students",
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
  // Ad landing pages keep visitors on the offer.
  if (pathname === "/" || pathname.endsWith("-bangalore")) return null;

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
    <nav aria-label="Breadcrumb" className="border-b border-neutral-100 bg-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="mx-auto flex max-w-7xl flex-wrap gap-1 px-4 py-1 text-sm text-neutral-600">
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex min-h-[44px] items-center gap-1.5">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? (
                <span className="font-medium text-neutral-900" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="inline-flex items-center hover:text-primary">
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
