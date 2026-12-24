import Image from "next/image";
import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { PageIntro } from "@/components/PageIntro";
import { PlayInView } from "@/components/PlayInView";
import { VideoTourLibrary } from "@/components/VideoTourLibrary";

const PHOTOS = [
  { file: "office-corridor-glass-partitions", caption: "The cabin corridor", alt: "Corridor of glass-walled cabins under a lit wooden ceiling", wide: true },
  { file: "workspace-orange-screens", caption: "Dedicated desks", alt: "Marble-topped desks with orange screens beside frosted glass cabins" },
  { file: "solo-cabin-workspace", caption: "Solo cabin", alt: "Solo cabin with a wooden desk, high-back chair and etched glass wall" },
  { file: "workspace-numbered-cabins", caption: "Single desk in a cabin", alt: "Single desk with a green screen inside a glass cabin" },
  { file: "3-seater-cabin-orange-screens", caption: "3-seater cabin", alt: "Cabin with a long white desk, green screens and three chairs" },
  { file: "6-seater-cabin-workspace", caption: "6-seater cabin", alt: "Team cabin with six chairs and orange desk screens" },
  { file: "meeting-room-frosted-glass", caption: "Meeting room", alt: "Meeting room with a wall screen, whiteboard and a long table" },
  { file: "workspace-yellow-green-walls", caption: "Shared workspace", alt: "Glass-walled cabins in the shared workspace" },
  { file: "water-fountain-ganesha-green-wall", caption: "Water feature", alt: "Water feature with a Ganesha idol against a green wall" },
  { file: "spacio-sign-green-wall", caption: "The green wall", alt: "Spacio Workspace sign on a wall of green leaves" },
  { file: "building-exterior-sree-devi-complex", caption: "Sree Devi Complex, N.A.T. Road", alt: "Sree Devi Complex seen from the street" },
];

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <PageIntro
        eyebrow="Photos of our office space in Basavanagudi, Bangalore"
        title="The space, as it is"
        text="Every photo was taken at the centre you will visit. Private cabins start at ₹8,500 a month and a dedicated desk is ₹4,000."
      >
        <Link href="/book-tour" className="btn-main">
          Book a private tour
        </Link>
        <CallLink location="gallery-cta" variant="inherit" className="btn-line" />
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4" aria-label="Photos">
        <PlayInView className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-5 md:gap-y-9">
          {PHOTOS.map((photo, i) => (
            <li key={photo.file} className={photo.wide ? "col-span-2" : ""}>
              <figure>
                <div className={`photo m-glass relative overflow-hidden bg-neutral-100 ${photo.wide ? "aspect-[16/9]" : "aspect-[4/3]"} ${photo.wide ? "" : "md:aspect-[8/9.3]"}`}>
                  <Image
                    src={`/images/${photo.file}.jpg`}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                    quality={68}
                    sizes={photo.wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                  />
                </div>
                <figcaption className="mt-2 text-sm text-neutral-700">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </PlayInView>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <VideoTourLibrary />
      </section>
    </div>
  );
}
