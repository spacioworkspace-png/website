"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { PHONE_HREF, whatsappUrl } from "@/lib/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

type CtaVariant = "primary" | "outline" | "header" | "inherit";

const variantClass: Record<CtaVariant, string> = {
  primary: "btn btn-solid",
  outline: "btn btn-line",
  header:
    "inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-medium text-neutral-800 hover:text-primary",
  /** Visual styles come from className */
  inherit: "inline-flex min-h-[44px] items-center justify-center gap-2",
};

type WhatsAppLinkProps = {
  message?: string;
  location: string;
  children?: React.ReactNode;
  className?: string;
  variant?: CtaVariant;
};

export function WhatsAppLink({
  message,
  location,
  children = "WhatsApp",
  className = "",
  variant = "primary",
}: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappUrl(message)}
      onClick={() => trackWhatsAppClick(location)}
      className={`${variantClass[variant]} ${className}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${typeof children === "string" ? children : "WhatsApp"} (opens in a new window)`}
    >
      <MessageCircle className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden />
      {children}
    </a>
  );
}

type CallLinkProps = {
  location: string;
  children?: React.ReactNode;
  className?: string;
  variant?: CtaVariant;
};

export function CallLink({
  location,
  children = "Call us",
  className = "",
  variant = "outline",
}: CallLinkProps) {
  return (
    <a
      href={PHONE_HREF}
      onClick={() => trackPhoneClick(location)}
      className={`${variantClass[variant]} ${className}`}
    >
      <Phone className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden />
      {children}
    </a>
  );
}

type ContactCtaPairProps = {
  whatsappMessage?: string;
  location: string;
  whatsappLabel?: string;
  callLabel?: string;
  className?: string;
  whatsappVariant?: CtaVariant;
  callVariant?: CtaVariant;
};

/** WhatsApp + Call side by side — use wherever both contact options belong together. */
export function ContactCtaPair({
  whatsappMessage,
  location,
  whatsappLabel = "WhatsApp",
  callLabel = "Call us",
  className = "",
  whatsappVariant = "primary",
  callVariant = "outline",
}: ContactCtaPairProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <WhatsAppLink message={whatsappMessage} location={location} variant={whatsappVariant}>
        {whatsappLabel}
      </WhatsAppLink>
      <CallLink location={location} variant={callVariant}>
        {callLabel}
      </CallLink>
    </div>
  );
}

type HeroContactRowProps = {
  whatsappMessage?: string;
  location: string;
  bookTourHref?: string;
  bookTourLabel?: string;
  whatsappLabel?: string;
  callLabel?: string;
  className?: string;
};

/** Hero pattern: book a tour first, then call, then WhatsApp. */
export function HeroContactRow({
  whatsappMessage,
  location,
  bookTourHref = "/book-tour",
  bookTourLabel = "Book a private tour",
  whatsappLabel = "Ask on WhatsApp",
  callLabel = "Call us",
  className = "",
}: HeroContactRowProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link
        href={bookTourHref}
        className="btn btn-solid"
      >
        {bookTourLabel}
      </Link>
      <CallLink location={`${location}-call`}>{callLabel}</CallLink>
      <WhatsAppLink message={whatsappMessage} location={`${location}-whatsapp`} variant="outline">
        {whatsappLabel}
      </WhatsAppLink>
    </div>
  );
}
