"use client";
import { useState } from "react";
import { PlanVideoSection } from "@/components/PlanVideoSection";
import { PublicTransportSection } from "@/components/PublicTransportSection";
import { ADDRESS, EMAIL, MAPS_URL, PHONE_DISPLAY, PHONE_HREF, whatsappUrl } from "@/lib/site";
import { trackLead } from "@/lib/tracking";
import { WA } from "@/lib/whatsapp-messages";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    workspace: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'm ${formData.name}. Phone: ${formData.phone}. Email: ${formData.email}. ${formData.message}${formData.workspace ? ` I'm interested in: ${formData.workspace}` : ''}`;
    trackLead("contact_form", "contact");
    window.open(`https://wa.me/917022780310?text=${encodeURIComponent(message)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:pt-10">
        <h1 className="max-w-[16ch]">Talk to Spacio Workspace</h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-neutral-700">
          Ask about a price, a cabin that is free, or a time to visit. WhatsApp and phone reach us fastest.
        </p>
        <div className="mt-10 grid gap-14 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl">Send us a message</h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-900 mb-2">
                  Your name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  aria-required="true"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-900 mb-2">
                  Email address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-required="true"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-900 mb-2">
                  Phone number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  aria-required="true"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label htmlFor="workspace" className="block text-sm font-medium text-neutral-900 mb-2">
                  Interested in
                </label>
                <select
                  id="workspace"
                  name="workspace"
                  autoComplete="off"
                  value={formData.workspace}
                  onChange={(e) => setFormData({ ...formData, workspace: e.target.value })}
                  className="w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary"
                >
                  <option value="">Select workspace type</option>
                  <option value="Solo Cabin">Solo Cabin</option>
                  <option value="3-Seater Cabin">3-Seater Cabin</option>
                  <option value="6-Seater Cabin">6-Seater Cabin</option>
                  <option value="Dedicated Desk">Dedicated Desk</option>
                  <option value="Meeting Room">Meeting Room</option>
                  <option value="Virtual Office">Virtual Office</option>
                  <option value="Day Pass">Day Pass</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-900 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  aria-required="true"
                  autoComplete="off"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary resize-none"
                  placeholder="For example: a 3-seater cabin from next month"
                />
              </div>

              <button type="submit" className="btn btn-solid w-full">
                {submitted ? "WhatsApp opened. Press send there to finish." : "Send on WhatsApp"}
              </button>
            </form>
          </div>

          <div className="space-y-9 lg:col-span-5 lg:border-l lg:border-neutral-300 lg:pl-12">
            <div>
              <h2 className="text-3xl">Call, write or chat</h2>
              <ul className="mt-4 border-t border-neutral-300">
                {[
                  { label: "Phone", value: PHONE_DISPLAY, href: PHONE_HREF },
                  { label: "WhatsApp", value: PHONE_DISPLAY, href: whatsappUrl(WA.general), external: true },
                  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                ].map((item) => (
                  <li key={item.label} className="border-b border-neutral-300">
                    <a
                      href={item.href}
                      className="flex flex-wrap justify-between gap-x-4 py-4 hover:text-primary"
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="text-neutral-600">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="display text-2xl">Visit</h3>
              <address className="mt-3 not-italic leading-relaxed text-neutral-700">
                {ADDRESS.street}
                <br />
                {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
              </address>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-3 inline-block text-primary"
              >
                Open in Google Maps
              </a>
            </div>
            <div>
              <h3 className="display text-2xl">Office hours</h3>
              <dl className="mt-3 space-y-1.5 text-neutral-700">
                {[
                  ["Monday to Friday", "9:00 AM – 7:00 PM"],
                  ["Saturday", "10:00 AM – 5:00 PM"],
                  ["Sunday", "Closed"],
                ].map(([day, hours]) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt>{day}</dt>
                    <dd className="font-medium">{hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-neutral-700">Cabin and desk members have access 24/7.</p>
            </div>
          </div>
        </div>
      </section>

      <PublicTransportSection />
      <PlanVideoSection showAllTours />
    </div>
  );
}
