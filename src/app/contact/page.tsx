import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageIntro } from "@/components/PageIntro";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { ADDRESS, EMAIL, MAPS_URL, PHONE_DISPLAY } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Contact Spacio Workspace, Basavanagudi"
        title="Ask us anything about working here"
        text="Tell us what you need and when. WhatsApp is the quickest way to reach us."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 md:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8">
          <h2 className="mb-5 text-2xl text-neutral-900 md:text-3xl">Send an enquiry</h2>
          <EnquiryForm source="contact_form" form="Contact" />
        </div>
        <div className="space-y-8 text-neutral-700">
          <div>
            <h2 className="text-2xl text-neutral-900 md:text-3xl">Or reach us directly</h2>
            <div className="mt-3 flex flex-col items-start">
              <WhatsAppLink
                location="contact-whatsapp"
                message={WA.general}
                variant="inherit"
                className="text-lg font-semibold text-[#0f7a43] hover:underline"
              >
                WhatsApp us
              </WhatsAppLink>
              <CallLink location="contact-call" variant="inherit" className="text-lg font-semibold text-neutral-900 hover:underline">
                {PHONE_DISPLAY}
              </CallLink>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex min-h-[44px] items-center text-lg font-semibold text-neutral-900 hover:underline"
              >
                {EMAIL}
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-2xl text-neutral-900 md:text-3xl">Visit</h2>
            <address className="mt-3 not-italic leading-relaxed">
              {ADDRESS.street}
              <br />
              {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
            </address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-semibold text-neutral-900 underline decoration-primary decoration-2 underline-offset-4"
            >
              Get directions
            </a>
          </div>
          <div>
            <h2 className="text-2xl text-neutral-900 md:text-3xl">When we are here</h2>
            <dl className="mt-3 max-w-sm">
              {[
                ["Monday to Friday", "9 AM to 7 PM"],
                ["Saturday", "10 AM to 5 PM"],
                ["Sunday", "Closed to visitors"],
                ["Cabin and desk members", "24/7 access"],
              ].map(([day, hours]) => (
                <div key={day} className="flex justify-between gap-6 border-t border-neutral-200 py-2.5">
                  <dt>{day}</dt>
                  <dd className="font-semibold text-neutral-900">{hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <PublicTransportSection />
    </div>
  );
}
