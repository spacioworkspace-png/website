import Link from "next/link";
import { getPlan, priceLabel } from "@/lib/site";

export function CabinDeskCompare() {
  const cabin = getPlan("solo-cabin");
  const desk = getPlan("dedicated-desks");

  return (
    <section className="mt-14 bg-neutral-50 py-14 md:mt-20 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-3">
          Private cabin or dedicated desk?
        </h2>
        <p className="text-neutral-600 max-w-2xl mb-8">
          Both are at Spacio Basavanagudi with 1Gbps internet and 24/7 access. Pick the enclosed cabin if you need a door. Pick the desk if you want a reserved seat in a shared bay.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 text-neutral-700">
              <tr>
                <th className="p-4 font-semibold"> </th>
                <th className="p-4 font-semibold">
                  <Link href="/workspaces/solo-cabin" className="text-primary hover:underline">
                    Solo cabin
                  </Link>
                </th>
                <th className="p-4 font-semibold">
                  <Link href="/workspaces/dedicated-desks" className="text-primary hover:underline">
                    Dedicated desk
                  </Link>
                </th>
              </tr>
            </thead>
            <tbody className="text-neutral-700">
              <tr className="border-t">
                <td className="p-4 font-medium">Price</td>
                <td className="p-4">{cabin ? priceLabel(cabin) : null}</td>
                <td className="p-4">{desk ? priceLabel(desk) : null}</td>
              </tr>
              <tr className="border-t bg-neutral-50/60">
                <td className="p-4 font-medium">Space</td>
                <td className="p-4">Enclosed private cabin, 1 person</td>
                <td className="p-4">Assigned desk in the shared workspace</td>
              </tr>
              <tr className="border-t">
                <td className="p-4 font-medium">Best if you</td>
                <td className="p-4">Take confidential calls or need a door for clients</td>
                <td className="p-4">Want a fixed seat without a private room</td>
              </tr>
              <tr className="border-t bg-neutral-50/60">
                <td className="p-4 font-medium">Access</td>
                <td className="p-4">24/7</td>
                <td className="p-4">24/7</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
