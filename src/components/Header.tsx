import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { WorkspacesNav } from "./WorkspacesNav";
import { CallLink, WhatsAppLink } from "./ContactCtas";
import { PHONE_DISPLAY } from "@/lib/site";

const mobileNavItems = [
  { href: "/", label: "Home" },
  { href: "/workspaces", label: "All workspaces" },
  { href: "/workspaces/solo-cabin", label: "Private cabins" },
  { href: "/workspaces/dedicated-desks", label: "Dedicated desks" },
  { href: "/workspaces/day-pass", label: "Day pass" },
  { href: "/workspaces/meeting-rooms", label: "Meeting rooms" },
  { href: "/workspaces/virtual-office", label: "Virtual office" },
  { href: "/pricing", label: "Prices" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/locations/basavanagudi", label: "Location" },
  { href: "/contact", label: "Contact" },
];

const desktopNavItems = [
  { href: "/pricing", label: "Prices" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/locations/basavanagudi", label: "Location" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/spacio-icon.png"
            alt=""
            width={153}
            height={176}
            className="h-10 w-auto shrink-0 lg:h-12"
            loading="eager"
            unoptimized
          />
          <span className="display whitespace-nowrap text-xl lg:text-[1.375rem]">Spacio Workspace</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          <WorkspacesNav />
          {desktopNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-[0.9375rem] font-medium text-neutral-800 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <WhatsAppLink location="header_whatsapp" variant="header" className="!hidden xl:!inline-flex" />
          <CallLink location="header_call" variant="header" className="whitespace-nowrap">
            <span className="sr-only xl:not-sr-only">{PHONE_DISPLAY}</span>
          </CallLink>
          <Link href="/book-tour" className="btn btn-solid whitespace-nowrap !px-5">
            Book a tour
          </Link>
        </div>

        <MobileNav items={mobileNavItems} />
      </div>
    </header>
  );
}
