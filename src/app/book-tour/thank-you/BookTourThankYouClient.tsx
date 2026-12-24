"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ShareSpacio } from "@/components/ShareSpacio";
import { trackTourConversion } from "@/lib/tracking";
import { getLastEnquiry } from "@/lib/leads";
import { WHATSAPP_URL } from "@/lib/site";

export function BookTourThankYouClient() {
  const [status, setStatus] = useState<"checking" | "saved" | "whatsapp">("checking");
  const [whatsappUrl, setWhatsappUrl] = useState(WHATSAPP_URL);
  const [when, setWhen] = useState("");

  useEffect(() => {
    trackTourConversion();
  }, []);

  useEffect(() => {
    let active = true;
    const enquiry = getLastEnquiry();
    Promise.resolve(enquiry?.saved ?? false).then((saved) => {
      if (!active) return;
      if (enquiry) {
        setWhatsappUrl(enquiry.whatsappUrl);
        setWhen(enquiry.when ?? "");
      }
      setStatus(saved ? "saved" : "whatsapp");
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <section className="mx-auto max-w-2xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-primary" aria-hidden />
        <h1 className="mt-6 text-3xl font-bold text-neutral-900 md:text-4xl">
          {status === "saved"
            ? "We have your tour request"
            : status === "whatsapp"
              ? "One more step: press send in WhatsApp"
              : "Sending your tour request"}
        </h1>
        <p role="status" className="mt-4 text-lg text-neutral-700">
          {status === "saved"
            ? `${when ? `You asked for ${when}. ` : ""}It is confirmed once you hear from us by phone or WhatsApp. For a quicker reply, press send in WhatsApp too.`
            : status === "whatsapp"
              ? "Your tour details are ready in WhatsApp. Press send there so your request reaches us, and we will confirm your visit."
              : "This takes a few seconds."}
        </p>
        <p className="mt-2 text-neutral-600">
          Need help now? Call{" "}
          <a href="tel:+917022780310" className="font-semibold text-primary hover:underline">
            +91 70227 80310
          </a>
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium rounded-xl bg-primary px-6 py-3 text-white font-semibold"
          >
            Open WhatsApp
          </a>
          <Link
            href="/"
            className="rounded-xl border-2 border-neutral-200 px-6 py-3 font-semibold text-neutral-900 hover:border-primary"
          >
            Back to home
          </Link>
          <Link
            href="/workspaces"
            className="rounded-xl border-2 border-neutral-200 px-6 py-3 font-semibold text-neutral-900 hover:border-primary"
          >
            View plans
          </Link>
        </div>
        <p className="mt-10 border-t border-neutral-200 pt-8 text-neutral-700">
          Know someone else who needs a quiet place to work?{" "}
          <ShareSpacio location="thank_you" className="font-semibold text-neutral-900 underline underline-offset-4" />
        </p>
      </section>
    </div>
  );
}
