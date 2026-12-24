"use client";

import type { ReactNode } from "react";
import { PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";
import { WA } from "@/lib/whatsapp-messages";

const box = "hidden h-11 w-11 items-center justify-center text-neutral-900 hover:bg-neutral-50 lg:inline-flex";

/** Quiet phone and WhatsApp icons for wider screens. Phones use the sticky bar instead. */
export function HeaderContact({ phoneIcon, whatsappIcon }: { phoneIcon: ReactNode; whatsappIcon: ReactNode }) {
  return (
    <>
      <a
        href={PHONE_HREF}
        onClick={() => trackPhoneClick("header_call")}
        className={box}
        aria-label={`Call ${PHONE_DISPLAY}`}
        title={`Call ${PHONE_DISPLAY}`}
      >
        {phoneIcon}
      </a>
      <a
        href={whatsappUrl(WA.general)}
        onClick={() => trackWhatsAppClick("header_whatsapp")}
        className={box}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us (opens in a new window)"
        title="WhatsApp us"
      >
        {whatsappIcon}
      </a>
    </>
  );
}
