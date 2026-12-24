"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { rememberSource } from "@/lib/leads";

const MobileStickyBar = dynamic(
  () => import("@/components/MobileStickyBar").then((m) => ({ default: m.MobileStickyBar })),
  { ssr: false }
);

const Analytics = dynamic(
  () => import("@vercel/analytics/next").then((m) => ({ default: m.Analytics })),
  { ssr: false }
);

export function DeferredWidgets() {
  useEffect(rememberSource, []);

  return (
    <>
      <MobileStickyBar />
      <Analytics />
    </>
  );
}
