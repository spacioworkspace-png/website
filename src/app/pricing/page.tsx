import { STUDENT_DAY_PASS } from "@/lib/site";
import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import { PageIntro } from "@/components/PageIntro";
import { PricingTable } from "@/components/PricingTable";
import { WA } from "@/lib/whatsapp-messages";

export default function PricingPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Coworking prices in Basavanagudi, Bangalore"
        title="Clear prices for every way of working here"
        text="“From” prices depend on the cabin that is free. Everything else is the listed price."
      >
        <a href="#enquire" className="btn-main">
          Get my exact quote
        </a>
        <Link href="/book-tour" className="btn-line">
          Book a private tour
        </Link>
      </PageIntro>

      <PricingTable />

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="before-heading">
        <h2 id="before-heading" className="text-3xl text-neutral-900 md:text-4xl">
          Before you pay
        </h2>
        <dl className="mt-6 grid gap-x-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="accent-rule py-5">
            <dt className="font-semibold text-neutral-900">Deposit</dt>
            <dd className="mt-1 leading-relaxed text-neutral-700">
              Refundable when you leave, as set out in our{" "}
              <Link href="/refund" className="underline underline-offset-4">
                refund policy
              </Link>
              . Your quote will state the amount.
            </dd>
          </div>
          <div className="accent-rule py-5">
            <dt className="font-semibold text-neutral-900">Cabins and desks</dt>
            <dd className="mt-1 leading-relaxed text-neutral-700">Monthly memberships, without a long commercial lease.</dd>
          </div>
          <div className="accent-rule py-5">
            <dt className="font-semibold text-neutral-900">Meeting rooms</dt>
            <dd className="mt-1 leading-relaxed text-neutral-700">
              Quoted for your date and headcount. Cancel at least 24 hours before for a full refund.
            </dd>
          </div>
          <div className="accent-rule py-5">
            <dt className="font-semibold text-neutral-900">GST and day passes</dt>
            <dd className="mt-1 leading-relaxed text-neutral-700">
              Ask us to show GST in your quote. Students aged 18 or over pay ₹{STUDENT_DAY_PASS} for a day pass. Day passes are not refundable once bought.
            </dd>
          </div>
        </dl>
      </section>

      <EnquirySection
        heading="Get my exact quote"
        text="Tell us the plan, how many people and when you want to start. We will send the full figure, with GST and any deposit shown."
        button="Get my exact quote"
        trackingLocation="membership-hero"
        whatsappMessage={WA.quoteExact}
      />
    </div>
  );
}
