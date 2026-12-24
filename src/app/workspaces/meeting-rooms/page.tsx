import { ServicePageShell } from "@/components/service/ServicePageShell";
import { pageMeta } from "@/lib/seo";
import { SEO_KEYWORDS } from "@/lib/seo-keywords";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Meeting Rooms in Basavanagudi, Bangalore | Book Hourly",
  description:
    "Private meeting rooms near Gandhi Bazaar for about 4 to 12 people, with a screen and whiteboard. Send your date and headcount for a price.",
  path: "/workspaces/meeting-rooms",
  keywords: [...SEO_KEYWORDS.meetingRoom],
  ogImage: "/images/meeting-room-frosted-glass.jpg",
  ogAlt: "Meeting room at Spacio Workspace Basavanagudi",
});

export default function MeetingRoomsPage() {
  return (
    <ServicePageShell
      planId="meeting-rooms"
      eyebrow="Meeting rooms near Gandhi Bazaar, Bangalore"
      title="Meeting rooms in Basavanagudi, by the hour"
      lead="A private room with a screen and whiteboard, for about 4 to 12 people."
      heroImage="/images/meeting-room-frosted-glass.jpg"
      heroImageAlt="Meeting room with a wall screen, whiteboard and a long table"
      trackingLocation="meeting-rooms-hero"
      whatsappMessage={WA.meetingRoom}
      main="Check a time"
      bodyTitle="For the talks that need a room"
      body={["Use it for client meetings, interviews, training or a decision that needs everyone in one place."]}
      included={["Seats for about 4 to 12, depending on the room", "A screen for presentations and video calls", "A whiteboard", "1 Gbps internet"]}
      steps={{"title": "To book", "items": ["Send the date, time and number of people.", "We confirm the room and the price.", "Arrive a few minutes early and we will show you in."]}}
      note={{"title": "If plans change:", "text": "Cancel at least 24 hours before for a full refund."}}
      quoteId="meeting"
      form={{"heading": "Check a date and time", "text": "Tell us when, for how long and how many people. We will confirm the room and the price.", "need": "Meeting room", "hint": "For example: 12 January, 3 PM, two hours, six people"}}
      related={[{"href": "/workspaces/day-pass", "label": "Day pass"}, {"href": "/workspaces/solo-cabin", "label": "Private cabins"}, {"href": "/workspaces/virtual-office", "label": "Virtual office"}]}
    />
  );
}
