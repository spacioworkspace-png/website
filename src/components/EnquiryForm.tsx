"use client";

import { useState } from "react";
import { submitEnquiry, type Enquiry } from "@/lib/leads";
import { PHONE_DISPLAY, whatsappUrl } from "@/lib/site";
import { trackLead } from "@/lib/tracking";

export const NEEDS = [
  "Solo cabin",
  "3-seater cabin",
  "6-seater cabin",
  "A cabin for another team size",
  "Dedicated desk",
  "Day pass",
  "Meeting room",
  "Virtual office",
  "Not sure yet",
];

type EnquiryFormProps = {
  /** Recorded with the lead event and the saved enquiry. */
  source: string;
  form?: Enquiry["form"];
  /** Preselected answer to "What do you need?" */
  need?: string;
  button?: string;
  hint?: string;
};

/** Three questions and one optional one. Saves the enquiry first, then opens WhatsApp. */
export function EnquiryForm({
  source,
  form = "Plan",
  need = "",
  button = "Send my enquiry",
  hint = "For example: three of us, from next month",
}: EnquiryFormProps) {
  const [data, setData] = useState({ name: "", phone: "", interest: need, message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "whatsapp">("idle");

  const set = (key: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData({ ...data, [key]: e.target.value });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    trackLead(source, form === "Contact" ? "contact" : "enquiry");
    const text = [`Hi! I'm ${data.name}. Phone: ${data.phone}.`, `I need: ${data.interest}.`, data.message]
      .filter(Boolean)
      .join(" ");
    const saved = await submitEnquiry({ form, ...data }, whatsappUrl(text));
    setStatus(saved ? "saved" : "whatsapp");
  }

  return (
    <form onSubmit={onSubmit} className="enquiry-form">
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required autoComplete="name" value={data.name} onChange={set("name")} />
      </div>
      <div>
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          required
          minLength={7}
          autoComplete="tel"
          value={data.phone}
          onChange={set("phone")}
        />
      </div>
      <div>
        <label htmlFor="need">What do you need?</label>
        <select id="need" name="need" required value={data.interest} onChange={set("interest")}>
          <option value="">Choose one</option>
          {NEEDS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message">
          Anything else? <span>(optional)</span>
        </label>
        <textarea id="message" name="message" rows={3} placeholder={hint} value={data.message} onChange={set("message")} />
      </div>
      <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn-main">
        {status === "sending" ? "Sending…" : button}
      </button>
      <p className="text-sm text-neutral-600">WhatsApp opens too, with your message ready to send.</p>
      <p role="status" className="font-medium text-neutral-900">
        {status === "saved"
          ? `Thank you, ${data.name}. We have your enquiry and will reply on ${data.phone}. Want an answer sooner? Press send in WhatsApp.`
          : status === "whatsapp"
            ? `One more step: press send in WhatsApp so your message reaches us. If it did not open, call ${PHONE_DISPLAY}.`
            : null}
      </p>
    </form>
  );
}
