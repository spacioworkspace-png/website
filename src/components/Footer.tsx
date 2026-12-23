import Link from "next/link";
import { EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

const explore = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Prices", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Video tours", href: "/gallery#video-tours" },
  { label: "Reviews", href: "/reviews" },
  { label: "Book a tour", href: "/book-tour" },
  { label: "Contact", href: "/contact" },
];

const workspace = [
  { label: "All workspaces", href: "/workspaces" },
  { label: "Private cabins", href: "/workspaces/solo-cabin" },
  { label: "3-seater cabin", href: "/workspaces/three-seater-cabin" },
  { label: "6-seater cabin", href: "/workspaces/six-seater-cabin" },
  { label: "Dedicated desks", href: "/workspaces/dedicated-desks" },
  { label: "Day pass", href: "/workspaces/day-pass" },
  { label: "Meeting rooms", href: "/workspaces/meeting-rooms" },
  { label: "Virtual office", href: "/workspaces/virtual-office" },
];

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-semibold text-white">{title}</p>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block py-1.5 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark border-t border-white/15 bg-aubergine pb-24 text-[0.9375rem] text-white/75 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <p className="display text-3xl text-white">Spacio Workspace</p>
            <p className="mt-4 max-w-[44ch] leading-relaxed">
              A boutique coworking space in Basavanagudi, Bangalore. Private cabins, dedicated desks, meeting rooms, day
              passes and a virtual office for professionals, startups and growing teams in South Bengaluru.
            </p>
          </div>

          <div className="lg:col-span-2">
            <LinkColumn title="Workspaces" links={workspace} />
          </div>
          <div className="lg:col-span-2">
            <LinkColumn title="Explore" links={explore} />
          </div>

          {/* Visible name, address and phone for local search */}
          <div className="col-span-2 lg:col-span-3" itemScope itemType="https://schema.org/LocalBusiness">
            <meta itemProp="name" content="Spacio Workspace" />
            <p className="font-semibold text-white">Visit</p>
            <div
              className="mt-4 leading-relaxed"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <span itemProp="streetAddress">No. 7, Sree Devi Complex, N.A.T. Road</span>
              <br />
              <Link href="/locations/basavanagudi" className="hover:text-white">
                <span itemProp="addressLocality">Basavanagudi</span>
              </Link>
              , <span itemProp="addressRegion">Bangalore</span> <span itemProp="postalCode">560004</span>
            </div>
            <ul className="mt-4">
              <li>
                <a
                  href={PHONE_HREF}
                  itemProp="telephone"
                  className="inline-block py-1.5 text-lg font-medium text-white hover:text-marigold"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={whatsappUrl(WA.general)} className="inline-block py-1.5 hover:text-white">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} itemProp="email" className="inline-block py-1.5 hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 hover:text-white"
                  aria-label="Spacio Workspace on Instagram (opens in a new window)"
                >
                  Instagram
                </a>
              </li>
              <li>
                <Link href="/locations/jayanagar" className="inline-block py-1.5 hover:text-white">
                  Coming from Jayanagar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 py-7 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Spacio Workspace. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6">
            {[
              { label: "Privacy policy", href: "/privacy" },
              { label: "Terms of service", href: "/terms" },
              { label: "Refund policy", href: "/refund" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="py-1.5 hover:text-white">
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.google.com/maps/place/Spacio+Workspace"
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 hover:text-white"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
