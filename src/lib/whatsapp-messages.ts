/** Context-aware WhatsApp prefills. Tracking events unchanged. */
export const WA = {
  general:
    "Hello Spacio, I would like to explore your workspace options and arrange a visit.",
  tour: "Hello Spacio, I would like to schedule a private tour of your Basavanagudi workspace.",
  dayPass:
    "Hello Spacio, is a day-pass seat free today?",
  student: "Hello Spacio, I am a student at (college). Is a ₹150 student day-pass seat free on (date)?",
  privateCabin: "Hello Spacio, I'd like to explore the available private cabins.",
  soloCabin: "Hello Spacio, I'd like to know which solo cabins are free, from (start date).",
  threeSeater: "Hello Spacio, I'd like to know if a 3-seater cabin is free, from (start date).",
  sixSeater: "Hello Spacio, I'd like to know if a 6-seater cabin is free, from (start date).",
  quoteExact: "Hello Spacio, please send me an exact quote for (plan), from (start date).",
  dedicatedDesk: "Hello Spacio, I'm interested in a dedicated desk at Spacio Workspace.",
  virtualOffice:
    "Hello Spacio, please send me the document list for your virtual office. My business type is (type).",
  meetingRoom: "Hello Spacio, I'd like a meeting room on (date) at (time) for (number) people.",
  membership:
    "Hello Spacio, I would like membership details and availability.",
  quote:
    "Hello Spacio, I would like to request a custom quote for my workspace needs.",
} as const;

export function whatsappMessageForPlan(planId: string): string {
  switch (planId) {
    case "day-pass":
      return WA.dayPass;
    case "solo-cabin":
      return WA.soloCabin;
    case "three-seater-cabin":
      return WA.threeSeater;
    case "six-seater-cabin":
      return WA.sixSeater;
    case "dedicated-desks":
      return WA.dedicatedDesk;
    case "virtual-office":
      return WA.virtualOffice;
    case "meeting-rooms":
      return WA.meetingRoom;
    default:
      return WA.general;
  }
}
