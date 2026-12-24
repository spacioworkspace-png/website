export type Season = "christmas" | "new-year" | null;

/** Christmas and New Year dressing, by the date in India. It puts itself away after the last day. */
export function seasonOn(date: Date): Season {
  const day = new Date(date.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (day >= "2026-12-24" && day <= "2026-12-26") return "christmas";
  if (day >= "2026-12-27" && day <= "2027-01-10") return "new-year";
  return null;
}

export const currentSeason = () => seasonOn(new Date());
