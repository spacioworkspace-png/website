"use client";

import { pushDataLayer } from "@/lib/tracking";
import { SITE_URL } from "@/lib/site";

const TEXT = `Looking for a quiet place to work in Basavanagudi? Have a look at Spacio Workspace: ${SITE_URL}/?utm_source=whatsapp&utm_medium=referral&utm_campaign=share`;

/** Opens WhatsApp with a ready message to pass on. Visits from it show as a referral in Analytics and in saved enquiries. */
export function ShareSpacio({ location, className }: { location: string; className?: string }) {
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(TEXT)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => pushDataLayer({ event: "share", method: "whatsapp", share_location: location })}
    >
      Share Spacio with a friend
    </a>
  );
}
