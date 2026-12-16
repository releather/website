const brandLogos = [
  "American Leather",
  "Bradington-Young",
  "Hancock & Moore",
  "Ralph Lauren",
  "Restoration Hardware",
  "Arizona Leather",
  "Scandinavian Designs",
];

const testimonials = [
  {
    icon: "fas fa-couch",
    before: "Two couches restored to perfect condition—pickup and communication were super easy. ",
    highlight: "Don't buy new when ReLeather can restore.",
    after: "",
  },
  {
    icon: "fas fa-gem",
    before: "",
    highlight: "Less than half the cost of a new couch.",
    after:
      " My dog-worn furniture looks almost brand new. Get a quote before you replace.",
  },
  {
    icon: "fas fa-star",
    before: "Redyed and restuffed our 14-year-old set. ",
    highlight: "Looks brand new in three weeks.",
    after: " Five out of five stars.",
  },
];

export default function BrandTrustSection() {
  return (
    <section
      className="border-b-4 border-black bg-releather-orange pt-12 pb-6 sm:pt-14 sm:pb-8 lg:pt-16 lg:pb-10"
      aria-labelledby="brand-trust-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="brand-trust-heading"
          className="mx-auto w-fit bg-white px-4 py-2 font-display text-4xl font-normal leading-tight tracking-tighter text-black sm:text-5xl lg:text-6xl text-center"
        >
          LEATHER RESTORATION SPECIALISTS
        </h2>
        <p className="mt-4 font-sans text-lg font-bold text-black/90 text-center">
          Trusted restoration experts serving high-end leather products.
        </p>
        <ul
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          aria-label="Furniture brands we restore"
        >
          {brandLogos.map((brand) => (
            <li key={brand}>
              <span className="inline-block bg-white px-3 py-2 font-sans text-[0.65rem] font-black uppercase tracking-[0.08em] text-black sm:text-xs">
                {brand}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ icon, before, highlight, after }, i) => (
            <blockquote
              key={i}
              className="flex flex-col items-center px-2 text-center"
            >
              <i
                className={`${icon} mb-3 text-2xl text-black`}
                aria-hidden
              />
              <p className="font-sans text-base font-medium leading-snug text-black/95">
                &ldquo;{before}
                <span className="bg-white px-1">
                  {highlight}
                </span>
                {after}&rdquo;
              </p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
