import rhinoImage from "../assets/images/rhino.jpg";

const rhinoFacts = [
  {
    fact: "5 species",
    description:
      "There are five living species of rhinoceros found across Africa and Asia.",
  },
  {
    fact: "50 km/h",
    description:
      "Despite their size, some rhinos can reach speeds of around 50 kilometres per hour.",
  },
  {
    fact: "40+ years",
    description:
      "Rhinos can live for more than 40 years when protected from major threats.",
  },
  {
    fact: "2,300+ kg",
    description: "Some rhino species can weigh more than 2,300 kilograms.",
  },
  {
    fact: "Ancient animals",
    description:
      "Rhinos have existed for millions of years, long before humans appeared.",
  },
  {
    fact: "Herbivores",
    description:
      "Rhinos are herbivores and spend much of their day feeding on plants and vegetation.",
  },
];

const FeaturedAnimal = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
          Featured Animal
        </p>

        <h2 className="mt-2 text-4xl font-bold text-primary">Meet the Rhino</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
        {/* Main image */}
        <div className="overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
          <img
            src={rhinoImage}
            alt="A rhinoceros standing in its habitat"
            className="h-full min-h-100 w-full object-cover"
          />
        </div>

        {/* Information */}
        <div className="rounded-3xl bg-primary p-8 text-white">
          <p className="text-sm uppercase tracking-widest">
            Powerful & Ancient
          </p>

          <h3 className="mt-4 text-3xl font-bold">Built for Survival</h3>

          <p className="mt-4 text-sm leading-6">
            Rhinos have roamed the earth for millions of years, making them one
            of the oldest groups of large mammals on our planet. Their thick
            skin, powerful bodies, and incredible sense of smell make them
            remarkably well-adapted to life in the wild. But even these
            formidable animals face serious threats from habitat loss and
            poaching.
          </p>

          <ul className="mt-6 space-y-3 border-t border-white/20 pt-6 text-sm">
            <li className="flex items-center gap-3">
              <span className="text-xl">🦏</span>
              <span>One of the world's largest land mammals</span>
            </li>

            <li className="flex items-center gap-3">
              <span className="text-xl">🌿</span>
              <span>Powerful herbivores built to survive on vegetation</span>
            </li>

            <li className="flex items-center gap-3">
              <span className="text-xl">🛡️</span>
              <span>Protected by conservation programmes around the world</span>
            </li>
          </ul>
        </div>

        {/* Small stat */}
        <div className="rounded-3xl bg-accent p-8 text-primary">
          <p className="text-sm uppercase tracking-widest">Rhino Facts</p>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
            {rhinoFacts.map(({ fact, description }) => (
              <div key={fact}>
                <p className="text-3xl font-bold">{fact}</p>
                <p className="mt-1 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAnimal;
