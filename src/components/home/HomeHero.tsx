import Image from "next/image";
import Link from "next/link";
import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { SeasonScene } from "@/components/Season";
import { GOOGLE_RATING } from "@/lib/google-rating";
import { WA } from "@/lib/whatsapp-messages";
import styles from "./HomeHero.module.css";

const HERO_IMAGE = "/images/office-corridor-glass-partitions.jpg";

export function HomeHero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Coworking space and private offices in Basavanagudi, Bangalore</p>

          <h1 id="hero-heading" className={styles.title}>
            Your private office in the heart of Basavanagudi
          </h1>

          <p className={styles.lead}>
            Quiet cabins from ₹8,500 a month and your own desk at ₹4,000, on N.A.T. Road near Gandhi Bazaar. No long commercial lease.
          </p>

          <p className={styles.trust}>
            <Link href="/reviews" className={styles.trustLink}>
              <span aria-hidden="true">★ </span>
              {GOOGLE_RATING.score} out of 5 on Google, from {GOOGLE_RATING.reviews} reviews
            </Link>
          </p>

          <div className={styles.ctas}>
            <Link href="/book-tour" className={styles.primaryCta}>
              Book a private tour
            </Link>
            <Link href="#find" className={styles.secondaryCta}>
              Find your workspace
            </Link>
          </div>

          <div className={styles.contactCtas}>
            <CallLink location="home_hero_call" className={styles.contactLink} variant="inherit" />
            <WhatsAppLink
              location="home_hero_whatsapp"
              message={WA.general}
              className={styles.contactLink}
              variant="inherit"
            />
          </div>

          <p className={styles.locale}>24/7 member access · 1 Gbps internet · Meeting rooms on site</p>
        </div>

        <div className={styles.media}>
          <figure className={styles.figure}>
            <Image
              src={HERO_IMAGE}
              alt="Corridor of glass-walled private cabins under a lit wooden ceiling at Spacio Workspace, Basavanagudi, Bangalore"
              fill
              className={styles.image}
              priority
              fetchPriority="high"
              quality={68}
              sizes="(max-width: 1023px) 100vw, 55vw"
            />
            {/* Frosted cabin doors that slide open once. Hidden when motion is reduced. */}
            <span className={`${styles.door} ${styles.doorLeft}`} aria-hidden="true">
              <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
                <path pathLength={1} d="M0 190 L250 90 L320 0 M250 90 L400 420 M0 560 L190 480 L250 90 M190 480 L400 800" />
              </svg>
            </span>
            <span className={`${styles.door} ${styles.doorRight}`} aria-hidden="true">
              <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
                <path pathLength={1} d="M400 120 L180 260 L90 0 M180 260 L0 420 M180 260 L300 610 L400 560 M300 610 L120 800" />
              </svg>
            </span>
            <SeasonScene />
          </figure>
        </div>
      </div>
    </section>
  );
}
