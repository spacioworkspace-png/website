import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { HeaderContact } from "./HeaderContact";

const NAV = [
  { href: "/workspaces/solo-cabin", label: "Private cabins" },
  { href: "/workspaces/dedicated-desks", label: "Desks" },
  { href: "/workspaces/day-pass", label: "Day pass" },
  { href: "/workspaces/meeting-rooms", label: "Meeting rooms" },
  { href: "/workspaces/virtual-office", label: "Virtual office" },
  { href: "/pricing", label: "Prices" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
];

const MOBILE_NAV = [
  { href: "/workspaces", label: "Find your workspace" },
  ...NAV,
  { href: "/gallery", label: "Gallery" },
  { href: "/locations/basavanagudi", label: "Location" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/95">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 xl:h-20">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" aria-label="Spacio Workspace, home">
          <Image
            src="/spacio-icon.png"
            alt=""
            width={153}
            height={176}
            className="h-10 w-auto shrink-0 xl:h-12"
            loading="eager"
            unoptimized
          />
          <span className="whitespace-nowrap font-semibold leading-tight text-neutral-900">Spacio Workspace</span>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <HeaderContact
            phoneIcon={<Phone className="h-5 w-5" aria-hidden />}
            whatsappIcon={<MessageCircle className="h-5 w-5" aria-hidden />}
          />
          <Link href="/book-tour" className="btn-main hidden !min-h-[44px] whitespace-nowrap !px-5 !text-sm lg:inline-flex">
            Book a private tour
          </Link>
          <MobileNav items={MOBILE_NAV} />
        </div>
      </div>
    </header>
  );
}
