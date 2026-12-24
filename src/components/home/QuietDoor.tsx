"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./QuietDoor.module.css";

/** Peaks of the noise line. The set repeats once so the line can slide without a seam. */
const PEAKS = [
  18, 46, 12, 70, 34, 88, 22, 58, 96, 30, 64, 14, 78, 40, 92, 26, 52, 84, 16, 60, 36, 74, 20, 90, 44, 66, 10, 80, 32, 56,
];
const STEP = 20;
const NOISE = [...PEAKS, ...PEAKS]
  .map((peak, i) => `L${i * STEP + STEP / 2} ${(i % 2 ? 100 + peak : 100 - peak).toFixed(0)}`)
  .join(" ");
const WIDTH = PEAKS.length * STEP * 2;

/**
 * The selling point, shown rather than described: noise on one side of a glass door, calm on the other.
 * The door starts closed in the HTML, so the section is complete without JavaScript or motion.
 */
export function QuietDoor() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setOpen(true);
        setRun(1);
        timer = window.setTimeout(() => setOpen(false), 1500);
      },
      { threshold: 0.45 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section className={styles.section} aria-labelledby="door-heading">
      <div className={styles.copy}>
        <h2 id="door-heading" className={styles.heading}>
          A door of your own
        </h2>
        <p className={styles.text}>
          Home is loud. An office lease is a long promise. Here you close a glass door and get on with it, in a lockable
          cabin for one, three or six people, from ₹8,500 a month.
        </p>
        <Link href="/workspaces/solo-cabin" className={styles.link}>
          See the private cabins
        </Link>
      </div>

      <div className={styles.scene}>
        <div ref={stageRef} className={`${styles.stage} ${open ? styles.open : ""}`} aria-hidden="true">
          <svg key={run} className={`${styles.noise} ${run ? styles.moving : ""}`} viewBox={`0 0 ${WIDTH} 200`} preserveAspectRatio="none">
            <path d={`M0 100 ${NOISE} L${WIDTH} 100`} />
          </svg>
          <div className={styles.door}>
            <svg className={styles.etch} viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice">
              <path d="M0 120 L210 40 L250 0 M210 40 L330 230 L600 130 M330 230 L250 400 M0 330 L130 270 L210 40 M600 330 L470 400" />
            </svg>
            <span className={styles.calm} />
            <span className={styles.handle} />
          </div>
        </div>
        <button
          type="button"
          className={styles.toggle}
          onClick={() => {
            setOpen(!open);
            setRun(run + 1);
          }}
        >
          {open ? "Close the door" : "Open the door"}
        </button>
      </div>
    </section>
  );
}
