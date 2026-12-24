import Link from "next/link";
import { WhatsAppLink } from "@/components/ContactCtas";
import { PlayInView } from "@/components/PlayInView";
import { getPlan, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";
import styles from "./WorkspaceChooser.module.css";

const CHOICES = [
  {
    planId: "solo-cabin",
    need: "I take private calls",
    detail: "A lockable cabin for one, with a door between you and everyone else.",
    link: "See private cabins",
    message: WA.soloCabin,
    location: "private_cabins",
  },
  {
    planId: "three-seater-cabin",
    need: "There are two or three of us",
    detail: "One lockable room for co-founders or a small partner team.",
    link: "See the 3-seater",
    message: WA.threeSeater,
    location: "three_seater",
  },
  {
    planId: "six-seater-cabin",
    need: "We are a team of up to six",
    detail: "A private team room, without a long commercial lease.",
    link: "See the 6-seater",
    message: WA.sixSeater,
    location: "six_seater",
  },
  {
    planId: "dedicated-desks",
    need: "I want my own desk",
    detail: "Your own seat and locker, open to you at any hour.",
    link: "See dedicated desks",
    message: WA.dedicatedDesk,
    location: "dedicated_desks",
  },
  {
    planId: "day-pass",
    need: "I need somewhere today",
    detail: "A seat from 9 AM to 7 PM, with fast internet, tea and coffee.",
    link: "See the day pass",
    message: WA.dayPass,
    location: "day_pass",
  },
  {
    planId: "meeting-rooms",
    need: "I have people to meet",
    detail: "A private room with a screen, by the hour, for about 4 to 12 people.",
    link: "See meeting rooms",
    message: WA.meetingRoom,
    location: "meeting_rooms",
  },
  {
    planId: "virtual-office",
    need: "I need a business address",
    detail: "A Basavanagudi address with your mail handled and help with the paperwork.",
    link: "See the virtual office",
    message: WA.virtualOffice,
    location: "virtual_office",
  },
];

/** Leads with the visitor's situation, then the plan and price that fits it. */
export function WorkspaceChooser({
  origin = "home_workspace",
  heading = "Which of these sounds like you?",
}: {
  /** Prefix for WhatsApp tracking */
  origin?: string;
  heading?: string;
}) {
  return (
    <section id="explore" className={styles.section} aria-labelledby="explore-heading">
      <h2 id="explore-heading" className={styles.heading}>
        {heading}
      </h2>
      <p className={styles.intro}>Seven ways to work here, from a single day to a room for your whole team.</p>
      <PlayInView className={styles.list}>
        {CHOICES.map((choice) => {
          const plan = getPlan(choice.planId);
          if (!plan) return null;
          return (
            <li key={choice.planId} className={`m-line ${styles.row}`}>
              <h3 className={styles.need}>{choice.need}</h3>
              <div>
                <p className={styles.plan}>{plan.name}</p>
                <p className={styles.detail}>{choice.detail}</p>
              </div>
              <p className={styles.price}>{priceLabel(plan)}</p>
              <div className={styles.actions}>
                <Link href={plan.path} className={styles.link}>
                  {choice.link}
                </Link>
                <WhatsAppLink
                  location={`${origin}_${choice.location}`}
                  message={choice.message}
                  variant="inherit"
                  className={styles.whatsapp}
                >
                  Ask on WhatsApp
                </WhatsAppLink>
              </div>
            </li>
          );
        })}
      </PlayInView>
    </section>
  );
}
