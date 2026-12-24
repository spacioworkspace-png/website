import Image from "next/image";
import Link from "next/link";
import { CallLink, WhatsAppLink } from "@/components/ContactCtas";
import { GOOGLE_RATING } from "@/lib/google-rating";
import { WA } from "@/lib/whatsapp-messages";
import styles from "./HomeHero.module.css";

/** Optimized private cabin — best LCP asset for premium hero photography. */
const HERO_IMAGE = "/images/hero-solo-cabin.jpg";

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
            <Link href="/workspaces" className={styles.secondaryCta}>
              Find your workspace
            </Link>
          </div>

          <div className={styles.contactCtas}>
            <CallLink location="home_hero_call" className={styles.secondaryCta} variant="inherit" />
            <WhatsAppLink
              location="home_hero_whatsapp"
              message={WA.general}
              className={styles.secondaryCta}
              variant="inherit"
            />
          </div>

          <p className={styles.locale}>24/7 member access · 1 Gbps internet · Meeting rooms on site</p>
        </div>

        <div className={styles.media}>
          <figure className={styles.figure}>
            <Image
              src={HERO_IMAGE}
              alt="Private solo cabin interior at Spacio Workspace, Basavanagudi, Bangalore"
              fill
              className={styles.image}
              priority
              fetchPriority="high"
              quality={68}
              sizes="(max-width: 1023px) 100vw, 55vw"
            />
            <figcaption className={styles.locationCard}>
              <span className={styles.locationCardTitle}>Spacio Workspace</span>
              <span className={styles.locationCardSub}>Basavanagudi · Bangalore</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
