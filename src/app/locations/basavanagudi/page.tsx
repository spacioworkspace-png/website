import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, MapPin, Clock, Wifi, Phone, Mail, Building2, Users, Train } from "lucide-react";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { FaqSection } from "@/components/FaqSection";
import { PricingTable } from "@/components/PricingTable";
import { CallLink } from "@/components/ContactCtas";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { ADDRESS, EMAIL, LOCATION_FAQS, MAPS_URL, PHONE_DISPLAY, PHONE_HREF, SITE_NAME } from "@/lib/site";

export const metadata = pageMeta({
  title: "Coworking near Bull Temple & Gandhi Bazaar | Spacio",
  description:
    "Find Spacio Workspace at Sree Devi Complex, N.A.T. Road, Basavanagudi. Directions, landmarks, hours and workspace prices in one place.",
  path: "/locations/basavanagudi",
  keywords: [...SEO_KEYWORDS.location],
  ogImage: "/images/building-exterior-sree-devi-complex.jpg",
  ogAlt: "Coworking space near Bull Temple and Lalbagh, Basavanagudi",
});

export default function BasavanagudiLocationPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="mx-auto max-w-7xl scroll-mt-16 px-4 py-10 md:py-16">
        <div className="mb-8 max-w-3xl">
          <p className="badge-premium">Address, directions and prices</p>
          <h1 className="mt-3 text-4xl text-neutral-900 md:text-6xl">Coworking space in Basavanagudi, Bangalore</h1>
          <p className="mt-5 text-lg text-neutral-700">
            One centre, at Sree Devi Complex on N.A.T. Road. Close to Gandhi Bazaar, Bull Temple and Lalbagh.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card-premium rounded-2xl border-2 border-primary/20 p-6 sm:p-8 bg-white">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-6 bg-neutral-100">
              <Image
                src="/images/building-exterior-sree-devi-complex.jpg"
                alt="Spacio Workspace, Sree Devi Complex, Basavanagudi"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Address and contact</h2>
            <p className="text-neutral-700 mb-6">
              <strong>{SITE_NAME}</strong>
              <br />
              {ADDRESS.street}
              <br />
              {ADDRESS.locality}, {ADDRESS.city} — {ADDRESS.postalCode}
            </p>
            <ul className="space-y-3 mb-6 text-neutral-700">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href={PHONE_HREF} className="hover:text-primary font-semibold">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href={`mailto:${EMAIL}`} className="hover:text-primary">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>24/7 member access</span>
              </li>
              <li className="flex items-center gap-2">
                <Wifi className="w-4 h-4 text-primary" />
                <span>1Gbps internet</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a
                className="btn-premium rounded-xl bg-primary px-5 py-3 text-white font-semibold inline-flex items-center gap-2 min-h-[44px]"
                href={`https://wa.me/917022780310?text=${encodeURIComponent("I want to visit Spacio Workspace in Basavanagudi")}`}
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
                <ArrowRight className="w-5 h-5" />
              </a>
              <CallLink location="basavanagudi-location" variant="outline" className="px-5 py-3">
                Call Us
              </CallLink>
              <Link
                href="/book-tour"
                className="rounded-xl border-2 border-primary px-5 py-3 font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
              >
                Book a free tour
              </Link>
              <a
                className="rounded-xl border-2 border-neutral-200 px-5 py-3 font-semibold hover:border-primary transition-colors"
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps
              </a>
            </div>
          </div>
          <iframe
            className="aspect-video w-full min-h-[280px] rounded-2xl ring-2 ring-neutral-200"
            loading="lazy"
            title="Map of Spacio Workspace, Basavanagudi"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Spacio%20Workspace%20Basavanagudi%20Sree%20Devi%20Complex&output=embed"
          />
        </div>
      </section>

      <PublicTransportSection />

      <PricingTable origin="basavanagudi" />

      <p className="mx-auto max-w-7xl px-4 pt-6 text-neutral-700">
        Coming from further south?{" "}
        <Link href="/locations/jayanagar" className="font-semibold text-neutral-900 underline underline-offset-4">
          How to reach us from Jayanagar
        </Link>
      </p>

      <FaqSection items={LOCATION_FAQS} title="Before you set off" />
    </div>
  );
}
