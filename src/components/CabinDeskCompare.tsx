import Link from "next/link";
import { getPlan, priceLabel } from "@/lib/site";

export function CabinDeskCompare() {
  const cabin = getPlan("solo-cabin");
  const desk = getPlan("dedicated-desks");

  return (
    <section className="bg-lilac">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <h2>
          Private cabin or dedicated desk?
        </h2>
        <p className="mt-4 mb-8 max-w-[62ch] leading-relaxed text-neutral-700">
          Both are at Spacio Basavanagudi with 1Gbps internet and 24/7 access. Pick the enclosed cabin if you need a door. Pick the desk if you want a reserved seat in a shared bay.
        </p>
        <div className="overflow-x-auto ">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="py-4 pr-6 font-semibold"> </th>
                <th className="py-4 pr-6 font-semibold">
                  <Link href="/workspaces/solo-cabin" className="text-primary hover:underline">
                    Solo cabin
                  </Link>
                </th>
                <th className="py-4 pr-6 font-semibold">
                  <Link href="/workspaces/dedicated-desks" className="text-primary hover:underline">
                    Dedicated desk
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody className="text-neutral-700">
              <tr className="border-t border-neutral-300">
                <td className="py-4 pr-6 font-medium">Price</td>
                <td className="py-4 pr-6">{cabin ? priceLabel(cabin) : null}</td>
                <td className="py-4 pr-6">{desk ? priceLabel(desk) : null}</td>
              </tr>
              <tr className="border-t border-neutral-300">
                <td className="py-4 pr-6 font-medium">Space</td>
                <td className="py-4 pr-6">Enclosed private cabin, 1 person</td>
                <td className="py-4 pr-6">Assigned desk in the shared workspace</td>
              </tr>
              <tr className="border-t border-neutral-300">
                <td className="py-4 pr-6 font-medium">Best if you</td>
                <td className="py-4 pr-6">Take confidential calls or need a door for clients</td>
                <td className="py-4 pr-6">Want a fixed seat without a private room</td>
              </tr>
              <tr className="border-t border-neutral-300">
                <td className="py-4 pr-6 font-medium">Access</td>
                <td className="py-4 pr-6">24/7</td>
                <td className="py-4 pr-6">24/7</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/workspaces/solo-cabin"
            className="btn btn-solid"
          >
            View private cabins
          </Link>
          <Link
            href="/workspaces/dedicated-desks"
            className="btn btn-line"
          >
            View dedicated desks
          </Link>
        </div>
      </div>
    </section>
  );
}
