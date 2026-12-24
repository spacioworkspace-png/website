import type { ReactNode } from "react";

function Icon({ children, box = "0 0 64 64", className }: { children: ReactNode; box?: string; className: string }) {
  return (
    <svg viewBox={box} className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const SMALL = "mb-4 h-16 w-16 overflow-visible";

/** Noise settles into a level line. */
export const CalmIcon = () => (
  <Icon className={SMALL}>
    <rect x="4" y="8" width="56" height="48" rx="6" />
    <path className="m-calm" d="M12 32l5-13 6 26 6-22 6 19 6-24 6 25 5-11" vectorEffect="non-scaling-stroke" />
  </Icon>
);

/** Bar heights are to scale: ₹200 for a day pass, about ₹133 for a day at your own desk. */
export const PriceIcon = () => (
  <Icon className={SMALL}>
    <path d="M6 58h52" />
    <rect className="m-grow" x="12" y="10" width="15" height="48" />
    <rect className="m-grow m-later" x="37" y="26" width="15" height="32" fill="currentColor" />
  </Icon>
);

/** The hands go once round the clock. */
export const ClockIcon = () => (
  <Icon className={SMALL}>
    <circle cx="32" cy="32" r="26" />
    <path className="m-hour" d="M32 32l11 7" />
    <path className="m-minute" d="M32 32V14" />
  </Icon>
);

/** A pin lands on the map. */
export const PinIcon = () => (
  <Icon className={SMALL}>
    <ellipse className="m-ring" cx="32" cy="54" rx="17" ry="5" />
    <g className="m-pin">
      <path d="M32 53S15 37 15 23a17 17 0 0 1 34 0c0 14-17 30-17 30z" />
      <circle cx="32" cy="23" r="6" />
    </g>
  </Icon>
);

/** A room with one chair for each person. A sign for the size, not a floor plan. */
export function SeatsIcon({ seats }: { seats: number }) {
  const columns = Math.min(seats, 3);
  const rows = Math.ceil(seats / 3);
  const width = columns * 30 + 18;
  const height = rows * 30 + 18;
  return (
    <Icon box="0 -3 111 81" className="mb-4 h-20 w-auto text-[var(--ink)]">
      <rect className="m-draw" pathLength={1} x="1.5" y={76.5 - height} width={width} height={height} rx="5" />
      {Array.from({ length: seats }, (_, i) => (
        <rect
          key={i}
          className="m-seat"
          style={{ ["--seat" as string]: i }}
          x={(i % 3) * 30 + 16.5}
          y={76.5 - height + Math.floor(i / 3) * 30 + 15}
          width="18"
          height="18"
          rx="6"
          fill="var(--primary)"
          stroke="none"
        />
      ))}
    </Icon>
  );
}
