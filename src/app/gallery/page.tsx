import Image from "next/image";
import { ClosingInvitation } from "@/components/ClosingInvitation";
import { VideoTourLibrary } from "@/components/VideoTourLibrary";
import { WA } from "@/lib/whatsapp-messages";

/** Wide photos take the full row on phones and two columns on larger screens. */
const PHOTOS = [
  { src: "/images/office-corridor-glass-partitions.jpg", label: "The cabin corridor", alt: "Lamplit corridor with etched-glass private cabins", wide: true },
  { src: "/images/solo-cabin-workspace.jpg", label: "Solo cabin", alt: "Solo cabin with a wooden desk and high-back chair" },
  { src: "/images/water-fountain-ganesha-green-wall.jpg", label: "Water feature", alt: "Lit stone water feature with a Ganesha idol and leaf wall" },
  { src: "/images/glass-cabins-daylight.jpg", label: "Glass cabins", alt: "Row of frosted-glass private cabins", wide: true },
  { src: "/images/workspace-orange-screens.jpg", label: "Dedicated desks", alt: "Dedicated desks with orange privacy screens", wide: true },
  { src: "/images/6-seater-cabin-workspace.jpg", label: "6-seater cabin", alt: "6-seater team cabin with mesh chairs" },
  { src: "/images/3-seater-cabin-orange-screens.jpg", label: "3-seater cabin", alt: "3-seater cabin with white desks" },
  { src: "/images/meeting-room-frosted-glass.jpg", label: "Meeting room", alt: "Meeting room with a wall-mounted screen and whiteboard", wide: true },
  { src: "/images/modern-bathroom-wash-area.jpg", label: "Team cabin", alt: "Team cabin with white desks and marble floor" },
  { src: "/images/workspace-numbered-cabins.jpg", label: "Single desk", alt: "Single desk between glass partitions" },
  { src: "/images/building-exterior-sree-devi-complex.jpg", label: "Sree Devi Complex", alt: "Sree Devi Complex on N.A.T. Road, home of Spacio Workspace" },
];

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 md:pb-28 lg:pt-10">
        <h1 className="max-w-[20ch]">Inside Spacio Workspace, Basavanagudi</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
          Photos of the private cabins, dedicated desks, meeting room and shared areas at our coworking space in
          Basavanagudi, Bangalore. Every one was taken at the centre you will visit.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-3 md:gap-5">
          {PHOTOS.map((photo, index) => (
            <li key={photo.src} className={photo.wide ? "col-span-2" : index === PHOTOS.length - 1 ? "col-span-2 md:col-span-1" : ""}>
              <figure>
                <div className={`relative w-full ${photo.wide ? "aspect-[16/10] md:aspect-[2/1.02]" : "aspect-square md:aspect-[1/1.045]"}`}>
                  <Image
                    src={photo.src}
                    alt={`${photo.alt} at Spacio Workspace, Basavanagudi`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    sizes={photo.wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                  />
                </div>
                <figcaption className="mt-2 text-[0.9375rem] text-neutral-700">{photo.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <VideoTourLibrary />

      <ClosingInvitation
        title="Photos only tell you so much"
        body="Come and hear how quiet the cabins are. A tour is free and takes about 15 to 20 minutes."
        whatsappMessage={WA.tour}
        location="gallery-cta"
      />
    </div>
  );
}
