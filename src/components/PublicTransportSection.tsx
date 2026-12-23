const ROUTES = [
  {
    title: "By metro",
    desc: "Lalbagh station on the Green Line is about 2.5 km away, roughly 8–10 minutes by auto.",
  },
  {
    title: "By bus",
    desc: "BMTC stops on N.A.T. Road and around Gandhi Bazaar are a 2–3 minute walk from the centre.",
  },
  {
    title: "By auto or cab",
    desc: "Ola, Uber and local autos all know Gandhi Bazaar. Ask for Sree Devi Complex, N.A.T. Road.",
  },
  {
    title: "Landmarks nearby",
    desc: "Bull Temple is about 5 minutes away and Lalbagh Botanical Garden about 10 minutes.",
  },
];

/** How to reach the Basavanagudi centre. Server-rendered, no client JS. */
export function PublicTransportSection() {
  return (
    <section aria-labelledby="public-transport-heading" className="bg-lilac">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 id="public-transport-heading">Getting here is easy</h2>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-neutral-700">
            Spacio Workspace is in Basavanagudi, within reach of all of South Bangalore by metro, bus, auto and cab.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
          {ROUTES.map((route) => (
            <div key={route.title}>
              <dt className="text-lg font-semibold">{route.title}</dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">{route.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
