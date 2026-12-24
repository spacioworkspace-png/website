import { AdLanding } from "@/components/AdLanding";
import { getPlan, priceLabel } from "@/lib/site";
import { WA } from "@/lib/whatsapp-messages";

export default function MeetingRoomsBangalorePage() {
  const plan = getPlan("meeting-rooms");

  return (
    <AdLanding
      title="Meeting rooms in Basavanagudi, Bangalore"
      lead="A private room with a screen and whiteboard, by the hour, for about 4 to 12 people."
      price={plan ? priceLabel(plan) : ""}
      image="/images/meeting-room-frosted-glass.jpg"
      imageAlt="Meeting room with a wall screen and long table"
      points={["Seats for about 4 to 12, depending on the room", "A screen for presentations and video calls", "A whiteboard", "1 Gbps internet"]}
      note="Cancel at least 24 hours before for a full refund."
      button="Check a time"
      need="Meeting room"
      hint="For example: 12 January, 3 PM, two hours, six people"
      quoteId="meeting"
      location="meeting-rooms-bangalore"
      whatsappMessage={WA.meetingRoom}
    />
  );
}
