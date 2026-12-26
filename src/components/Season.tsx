import Link from "next/link";
import { currentSeason } from "@/lib/season";
import styles from "./Season.module.css";

/** Slim greeting above the header on every page. */
export function SeasonBar() {
  const season = currentSeason();
  if (!season) return null;
  return (
    <aside className={styles.bar} aria-label="Season's greetings">
      <p>
        {season === "christmas" ? "Merry Christmas. We are open." : "Happy New Year from Spacio."}{" "}
        <Link href="/book-tour">{season === "christmas" ? "Book a tour" : "Book a New Year tour"}</Link>
      </p>
    </aside>
  );
}

/** Strings of warm bulbs. Decorative, and drawn as a pattern so it fits any width. */
function Lights({ id }: { id: string }) {
  return (
    <svg className={styles.lights} aria-hidden="true">
      <defs>
        <pattern id={`${id}-wire`} width="160" height="56" patternUnits="userSpaceOnUse">
          <path d="M0 4Q80 44 160 4" fill="none" stroke="#3f4a3c" strokeWidth="2" />
        </pattern>
        {[
          [{ x: 24, y: 14.5, c: "#ffd166" }, { x: 80, y: 24, c: "#ff6b35" }, { x: 136, y: 14.5, c: "#ffd166" }],
          [{ x: 52, y: 21, c: "#fff1c9" }, { x: 108, y: 21, c: "#d7263d" }],
        ].map((bulbs, i) => (
          <pattern key={i} id={`${id}-bulbs${i}`} width="160" height="56" patternUnits="userSpaceOnUse">
            {bulbs.map((b) => (
              <g key={b.x}>
                <circle cx={b.x} cy={b.y + 10} r="11" fill={b.c} opacity="0.28" />
                <rect x={b.x - 2.5} y={b.y - 1} width="5" height="5" fill="#3f4a3c" />
                <ellipse cx={b.x} cy={b.y + 10} rx="5" ry="7" fill={b.c} />
              </g>
            ))}
          </pattern>
        ))}
      </defs>
      <rect width="100%" height="56" fill={`url(#${id}-wire)`} />
      <rect className={styles.glow} width="100%" height="56" fill={`url(#${id}-bulbs0)`} />
      <rect className={`${styles.glow} ${styles.glowLate}`} width="100%" height="56" fill={`url(#${id}-bulbs1)`} />
    </svg>
  );
}

/** Lights over the homepage photo, with snow at Christmas and gold confetti at New Year. */
export function SeasonScene() {
  const season = currentSeason();
  if (!season) return null;
  return (
    <span className={`${styles.scene} ${season === "christmas" ? styles.snow : styles.gold}`} aria-hidden="true">
      <span className={styles.far} />
      <span className={styles.near} />
      <Lights id="hero-lights" />
    </span>
  );
}

export function SeasonLights() {
  return currentSeason() ? <Lights id="cta-lights" /> : null;
}
