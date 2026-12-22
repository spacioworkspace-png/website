import Link from "next/link";
import { CallLink } from "@/components/ContactCtas";
import { ADDRESS, MAPS_URL } from "@/lib/site";

/** Basavanagudi address, landmarks and directions — shown on every service page. */
export function CentreDetails({ trackingLocation }: { trackingLocation: string }) {
  return (
    <section className="bg-neutral-50 border-y border-neutral-100 py-12 md:py-16" aria-labelledby="centre-heading">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
        <div>
          <h2 id="centre-heading" className="text-2xl sm:text-3xl font-bold text-neutral-900">
            At our Basavanagudi centre
          </h2>
          <address className="mt-4 not-italic text-neutral-700 leading-relaxed">
            {ADDRESS.street}
            <br />
            {ADDRESS.locality}, {ADDRESS.city} {ADDRESS.postalCode}
          </address>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-300 px-5 text-sm font-semibold text-neutral-900 hover:border-primary hover:text-primary"
            >
              Get directions
            </a>
            <CallLink location={`${trackingLocation}-centre-call`} className="!text-sm !py-2">
              Call the centre
            </CallLink>
          </div>
        </div>
        <ul className="space-y-3 text-neutral-700 leading-relaxed">
          <li>
            <strong className="text-neutral-900">Landmarks:</strong> Gandhi Bazaar, Bull Temple (about 5 minutes) and
            Lalbagh (about 10 minutes).
          </li>
          <li>
            <strong className="text-neutral-900">Bus:</strong> BMTC stops are a 2–3 minute walk away.
          </li>
          <li>
            <strong className="text-neutral-900">Visiting from nearby:</strong>{" "}
            <Link href="/locations/basavanagudi" className="font-semibold text-primary hover:underline">
              Basavanagudi location guide
            </Link>{" "}
            and{" "}
            <Link href="/locations/jayanagar" className="font-semibold text-primary hover:underline">
              how to reach us from Jayanagar
            </Link>
            .
          </li>
        </ul>
      </div>
    </section>
  );
}
