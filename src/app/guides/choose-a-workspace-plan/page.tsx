import { GuideLayout } from "@/components/GuideLayout";
import { pageMeta } from "@/lib/seo";
import { WA } from "@/lib/whatsapp-messages";

export const metadata = pageMeta({
  title: "Day Pass, Desk or Cabin? How to Choose | Spacio",
  description:
    "A plain guide to choosing between a day pass, dedicated desk, private cabin, meeting room or virtual office at Spacio Workspace in Basavanagudi.",
  path: "/guides/choose-a-workspace-plan",
  ogImage: "/images/workspace-numbered-cabins.jpg",
  ogAlt: "Workspace options at Spacio Workspace, Basavanagudi",
});

export default function ChoosePlanGuide() {
  return (
    <GuideLayout
      eyebrow="Guide · Choosing a plan"
      title="Day pass, dedicated desk or private cabin: which one should you choose?"
      intro="Spacio Workspace in Basavanagudi, South Bengaluru offers five ways to work or hold a business address. The right one depends on how often you come in, how much privacy you need and how many people are with you."
      sections={[
        {
          heading: "Choose a day pass if you come in occasionally",
          paragraphs: [
            "A day pass gives you a seat for a single day, from 9 AM to 7 PM. It suits freelancers, visitors to Bengaluru and anyone trying the centre before committing to more.",
          ],
          bullets: [
            "Includes a workspace seat, high-speed internet, printing support, beverages and common areas.",
            "No monthly commitment, and a good first step before a tour.",
          ],
          link: { href: "/workspaces/day-pass", label: "See the day pass" },
        },
        {
          heading: "Choose a dedicated desk if you want the same seat every day",
          paragraphs: [
            "A dedicated desk is an assigned seat in a shared bay. It suits people who work from the centre regularly and want somewhere to leave their things.",
          ],
          bullets: [
            "Assigned seat with locker storage.",
            "1Gbps internet and 24/7 member access.",
            "Open-plan, so it is not the best fit for frequent confidential calls.",
          ],
          link: { href: "/workspaces/dedicated-desks", label: "See dedicated desks" },
        },
        {
          heading: "Choose a private cabin if you need a door",
          paragraphs: [
            "Cabins are lockable rooms. Pick the size by headcount: solo for one person, 3-seater for co-founders or a small team, 6-seater for a team of up to six.",
          ],
          bullets: [
            "Privacy for calls and confidential work.",
            "1Gbps internet and 24/7 member access.",
            "Cabin availability is limited, so ask the team what is free.",
          ],
          link: { href: "/workspaces/solo-cabin", label: "See private cabins" },
        },
        {
          heading: "Add a meeting room when you need to host",
          paragraphs: [
            "Meeting rooms are booked by the hour and suit about 4 to 12 people, with AV for hybrid calls. Members and non-members alike can ask about availability.",
          ],
          link: { href: "/workspaces/meeting-rooms", label: "See meeting rooms" },
        },
        {
          heading: "Choose a virtual office if you only need the address",
          paragraphs: [
            "The virtual office is an annual plan that gives your business a Basavanagudi address and mail handling. It does not include a desk, so add a day pass or dedicated desk if you also want to work on site.",
          ],
          link: { href: "/workspaces/virtual-office", label: "See the virtual office" },
        },
        {
          heading: "Still not sure?",
          paragraphs: [
            "The quickest way to decide is to see the space. Book a free tour and the team will help you match a plan to how you actually work.",
          ],
        },
      ]}
      whatsappMessage={WA.membership}
      related={[
        { href: "/pricing", label: "All membership options" },
        { href: "/locations/south-bangalore", label: "Coworking in South Bangalore" },
        { href: "/guides/virtual-office-gst-bangalore", label: "Virtual office for GST" },
      ]}
    />
  );
}
