"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { submitEnquiry } from "@/lib/leads";
import { getPlan, PHONE_DISPLAY, priceLabel, whatsappUrl } from "@/lib/site";
import { pushDataLayer, trackLead } from "@/lib/tracking";
import styles from "./WorkspaceFinder.module.css";

/** `need` matches the choices in the enquiry form, so saved enquiries sort together. */
const WHO = [
  { label: "Just me, with a door", planId: "solo-cabin", need: "Solo cabin" },
  { label: "Just me, at a desk", planId: "dedicated-desks", need: "Dedicated desk" },
  { label: "Two or three of us", planId: "three-seater-cabin", need: "3-seater cabin" },
  { label: "Four to six of us", planId: "six-seater-cabin", need: "6-seater cabin" },
  { label: "Me, for a day", planId: "day-pass", need: "Day pass" },
  { label: "People I need to meet", planId: "meeting-rooms", need: "Meeting room" },
  { label: "My business needs an address", planId: "virtual-office", need: "Virtual office" },
];
const WHEN = ["This week", "This month", "Next month", "I am only looking"];

/** Two taps to a plan and its price, then a name and number to check what is free. */
export function WorkspaceFinder() {
  const [who, setWho] = useState<(typeof WHO)[number] | null>(null);
  const [when, setWhen] = useState("");
  const [contact, setContact] = useState({ name: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "whatsapp">("idle");
  const questionRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const step = !who ? 1 : !when ? 2 : 3;
  const plan = who ? getPlan(who.planId) : undefined;

  // After a tap, take keyboard and screen reader users to the next question.
  useEffect(() => {
    if (!moved.current) return;
    questionRef.current?.focus({ preventScroll: true });
    // On phones the tapped answer can be well below the top of the card.
    if ((cardRef.current?.getBoundingClientRect().top ?? 100) < 64) cardRef.current?.scrollIntoView();
  }, [step]);

  function next(change: () => void, answer: string) {
    moved.current = true;
    pushDataLayer({ event: "finder_step", finder_step: step, finder_answer: answer });
    change();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!who || status === "sending") return;
    setStatus("sending");
    trackLead("home-finder", "enquiry");
    const message = `Start: ${when}.`;
    const text = `Hi! I'm ${contact.name}. Phone: ${contact.phone}. I need: ${who.need}. ${message} What is free?`;
    const saved = await submitEnquiry({ form: "Finder", ...contact, interest: who.need, message }, whatsappUrl(text));
    setStatus(saved ? "saved" : "whatsapp");
  }

  const question = step === 1 ? "Who is it for?" : step === 2 ? "When would you like to start?" : (plan?.name ?? "");

  return (
    <section id="find" className={styles.section} aria-labelledby="find-heading">
      <div className={styles.inner}>
        <div>
          <h2 id="find-heading" className={styles.heading}>
            Find your place in two taps
          </h2>
          <p className={styles.intro}>Tell us who it is for and when. We will show the plan that fits and check what is free.</p>
        </div>

        <div ref={cardRef} className={styles.card}>
          <div className={styles.top}>
            <p>Step {step} of 3</p>
            {step > 1 && status === "idle" ? (
              <button type="button" className={styles.back} onClick={() => (step === 3 ? setWhen("") : setWho(null))}>
                Back
              </button>
            ) : null}
          </div>
          <div className={styles.track} aria-hidden="true">
            <span style={{ transform: `scaleX(${step / 3})` }} />
          </div>

          <div key={step} className={styles.step}>
            <h3 ref={questionRef} tabIndex={-1} className={styles.question}>
              {question}
            </h3>

            {step === 1 ? (
              <div className={styles.options}>
                {WHO.map((option) => (
                  <button key={option.planId} type="button" onClick={() => next(() => setWho(option), option.need)}>
                    {option.label}
                  </button>
                ))}
              </div>
            ) : null}

            {step === 2 ? (
              <div className={styles.options}>
                {WHEN.map((option) => (
                  <button key={option} type="button" onClick={() => next(() => setWhen(option), option)}>
                    {option}
                  </button>
                ))}
              </div>
            ) : null}

            {step === 3 && plan ? (
              <>
                <p className={styles.price}>{priceLabel(plan)}</p>
                <p className={styles.detail}>
                  {plan.shortDescription}{" "}
                  <Link href={plan.path}>See the details</Link>
                </p>
                <form onSubmit={onSubmit} className="enquiry-form">
                  <div className={styles.fields}>
                    <div>
                      <label htmlFor="finder-name">Name</label>
                      <input
                        id="finder-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="finder-phone">Phone</label>
                      <input
                        id="finder-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        minLength={7}
                        autoComplete="tel"
                        value={contact.phone}
                        onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-main" disabled={status !== "idle"} aria-busy={status === "sending"}>
                    {status === "sending" ? "Sending…" : status === "idle" ? "Check what is free" : "Sent"}
                  </button>
                  <p role="status" className={styles.note}>
                    {status === "saved"
                      ? `Thank you, ${contact.name}. We have your enquiry and will reply on ${contact.phone}. Want an answer sooner? Press send in WhatsApp.`
                      : status === "whatsapp"
                        ? `One more step: press send in WhatsApp so your message reaches us. If it did not open, call ${PHONE_DISPLAY}.`
                        : "WhatsApp opens too, with your message ready to send."}
                  </p>
                  {status === "saved" || status === "whatsapp" ? (
                    <Link href="/book-tour" className="btn-line">
                      Choose a time to visit
                    </Link>
                  ) : null}
                </form>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
