const testimonials = [
  {
    icon: "fas fa-couch",
    quote:
      "Two couches restored to perfect condition—pickup and communication were super easy. Don't buy new when ReLeather can restore.",
  },
  {
    icon: "fas fa-gem",
    quote:
      "Less than half the cost of a new couch. My dog-worn furniture looks almost brand new. Get a quote before you replace.",
  },
  {
    icon: "fas fa-star",
    quote:
      "Redyed and restuffed our 14-year-old set. Looks brand new in three weeks. Five out of five stars.",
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
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ icon, quote }, i) => {
            const topEdge =
              i === 0
                ? "brush-stroke-edge-top"
                : i === 1
                  ? "brush-stroke-edge-top-alt"
                  : "brush-stroke-edge-top-alt2";
            const bottomEdge =
              i === 0
                ? "brush-stroke-edge-bottom"
                : i === 1
                  ? "brush-stroke-edge-bottom-alt"
                  : "brush-stroke-edge-bottom-alt2";
            return (
              <blockquote
                key={i}
                className="flex flex-col items-center text-center"
              >
                <span
                  className={`brush-stroke-edge ${topEdge}`}
                  aria-hidden
                />
                <div className="px-6 py-5">
                  <i
                    className={`${icon} mb-3 text-2xl text-black`}
                    aria-hidden
                  />
                  <p className="font-sans text-base font-medium leading-snug text-black/95">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>
                <span
                  className={`brush-stroke-edge ${bottomEdge}`}
                  aria-hidden
                />
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
