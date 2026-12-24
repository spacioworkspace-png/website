const WAYS = [
  { title: "Landmarks", text: "On N.A.T. Road, close to Gandhi Bazaar. Bull Temple is about five minutes away and Lalbagh about ten." },
  { title: "Bus", text: "BMTC stops are a two to three minute walk away." },
  { title: "Auto or cab", text: "Ask for Sree Devi Complex, N.A.T. Road, near Gandhi Bazaar." },
];

/** How to get to the centre. Only distances the centre has confirmed belong here. */
export function PublicTransportSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:py-20" aria-labelledby="getting-here-heading">
      <h2 id="getting-here-heading" className="text-3xl text-neutral-900 md:text-4xl">
        Getting here
      </h2>
      <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
        {WAYS.map((way) => (
          <li key={way.title} className="accent-rule py-5">
            <h3 className="text-lg font-semibold text-neutral-900">{way.title}</h3>
            <p className="mt-1 leading-relaxed text-neutral-700">{way.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
