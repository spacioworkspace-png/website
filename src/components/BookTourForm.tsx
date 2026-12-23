"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { trackLead } from "@/lib/tracking";
import { CallLink } from "@/components/ContactCtas";
import { ADDRESS, MAPS_URL } from "@/lib/site";

const fieldClass =
  "w-full rounded-[2px] border border-neutral-400 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-primary";

export function BookTourForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const emailBit = formData.email ? ` Email: ${formData.email}.` : "";
    const message = `Hi! I'm ${formData.name}. Phone: ${formData.phone}.${emailBit} I'd like to book a tour at Spacio Workspace Basavanagudi on ${formData.preferredDate} at ${formData.preferredTime}. ${formData.message ? `Message: ${formData.message}` : ""}`;
    trackLead("book_tour_form");
    window.open(`https://wa.me/917022780310?text=${encodeURIComponent(message)}`, "_blank");
    router.push("/book-tour/thank-you");
  };

  return (
    <div className="mt-10 grid gap-14 md:mt-14 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-7">
        <h2 className="sr-only">Tour details</h2>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate={false}>
          <div>
            <label htmlFor="tour-name" className="block text-sm font-medium text-neutral-900 mb-2">
              Your name <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="tour-name"
              name="name"
              required
              aria-required="true"
              autoComplete="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={fieldClass}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="tour-email" className="block text-sm font-medium text-neutral-900 mb-2">
              Email <span className="font-normal text-neutral-500">(optional)</span>
            </label>
            <input
              type="email"
              id="tour-email"
              name="email"
              autoComplete="email"
              inputMode="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={fieldClass}
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label htmlFor="tour-phone" className="block text-sm font-medium text-neutral-900 mb-2">
              Phone number <span aria-hidden="true">*</span>
            </label>
            <input
              type="tel"
              id="tour-phone"
              name="phone"
              required
              aria-required="true"
              autoComplete="tel"
              inputMode="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={fieldClass}
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="tour-date" className="block text-sm font-medium text-neutral-900 mb-2">
                Preferred date <span aria-hidden="true">*</span>
              </label>
              <input
                type="date"
                id="tour-date"
                name="preferredDate"
                required
                aria-required="true"
                autoComplete="off"
                value={formData.preferredDate}
                onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="tour-time" className="block text-sm font-medium text-neutral-900 mb-2">
                Preferred time <span aria-hidden="true">*</span>
              </label>
              <select
                id="tour-time"
                name="preferredTime"
                required
                aria-required="true"
                autoComplete="off"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className={`${fieldClass} bg-white`}
              >
                <option value="">Select time</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
                <option value="5:00 PM">5:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="tour-message" className="block text-sm font-medium text-neutral-900 mb-2">
              Anything we should know? <span className="font-normal text-neutral-500">(optional)</span>
            </label>
            <textarea
              id="tour-message"
              name="message"
              rows={3}
              autoComplete="off"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`${fieldClass} resize-none`}
              placeholder="For example: a cabin for three from next month"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? "Opening WhatsApp…" : "Send my tour request on WhatsApp"}
          </button>
          <CallLink location="book-tour-form" variant="outline" className="w-full">
            Or call us to book
          </CallLink>
        </form>
      </div>

      <div className="space-y-9 lg:col-span-5 lg:border-l lg:border-neutral-300 lg:pl-12">
        <div>
          <h3 className="display text-2xl">What happens on a tour</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-neutral-700 marker:text-primary">
            <li>You see the private cabins and dedicated desks, and sit down in whichever you like.</li>
            <li>You see the meeting rooms and shared areas.</li>
            <li>You can test the WiFi on your own phone or laptop.</li>
            <li>We answer your questions on price, GST, deposit and availability.</li>
          </ul>
          <p className="mt-4 leading-relaxed text-neutral-700">It takes about 15 to 20 minutes and costs nothing.</p>
        </div>
        <div>
          <h3 className="display text-2xl">Where to come</h3>
          <address className="mt-3 not-italic leading-relaxed text-neutral-700">
            {ADDRESS.street}
            <br />
            {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
          </address>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block text-primary">
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
