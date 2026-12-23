import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { ADDRESS, MAPS_URL } from "@/lib/site";

/** Basavanagudi address, landmarks and directions, shown on every service page. */
export function CentreDetails({ trackingLocation }: { trackingLocation: string }) {
  return (
    <section className="border-t border-neutral-200" aria-labelledby="centre-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16">
        <h2 id="centre-heading" className="lg:col-span-4">
          At our Basavanagudi centre
        </h2>
        <div className="lg:col-span-4">
          <address className="text-lg not-italic leading-relaxed">
            {ADDRESS.street}
            <br />
            {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
          </address>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              Get directions
            </a>
            <CallLink
              location={`${trackingLocation}-centre-call`}
              variant="inherit"
              className="font-semibold text-primary"
            >
              Call the centre
            </CallLink>
          </div>
        </div>
        <ul className="space-y-3 leading-relaxed text-neutral-700 lg:col-span-4">
          <li>
            Landmarks: Gandhi Bazaar, Bull Temple (about 5 minutes) and Lalbagh (about 10 minutes).
          </li>
          <li>Bus: BMTC stops are a 2–3 minute walk away.</li>
          <li>
            More on{" "}
            <Link href="/locations/basavanagudi" className="text-link text-primary">
              our Basavanagudi location
            </Link>{" "}
            and{" "}
            <Link href="/locations/jayanagar" className="text-link text-primary">
              how to reach us from Jayanagar
            </Link>
            .
          </li>
        </ul>
      </div>
    </section>
  );
}
