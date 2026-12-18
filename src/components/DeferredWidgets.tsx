"use client";

import dynamic from "next/dynamic";
// Static import: breadcrumbs are server-rendered and hydrate with the page, so the bar never
// appears after load (which shifted <main> down 69px on inner pages).
import { Breadcrumbs } from "@/components/Breadcrumbs";


const FloatingContact = dynamic(
  () => import("@/components/FloatingContact").then((m) => ({ default: m.FloatingContact })),
  { ssr: false }
);

const MobileStickyBar = dynamic(
  () => import("@/components/MobileStickyBar").then((m) => ({ default: m.MobileStickyBar })),
  { ssr: false }
);

const Analytics = dynamic(
  () => import("@vercel/analytics/next").then((m) => ({ default: m.Analytics })),
  { ssr: false }
);

export function DeferredWidgets() {
  return (
    <>
      <Breadcrumbs />
      <FloatingContact />
      <MobileStickyBar />
      <Analytics />
    </>
  );
}
