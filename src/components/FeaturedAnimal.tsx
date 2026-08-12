import rhinoImage from "../assets/images/rhino.jpg";

type RhinoFacts = {
  fact: string;
  description: string;
};

const rhinoFacts: RhinoFacts[] = [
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
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mb-6 sm:mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary sm:text-sm">
          Featured Animal
        </p>

        <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
          Meet the Rhino
        </h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-3 xl:grid-rows-2">
        {/* Main image */}
        <div className="overflow-hidden rounded-3xl lg:col-span-2 lg:row-span-2">
          <img
            src={rhinoImage}
            alt="A rhinoceros standing in its habitat"
            className="h-80 w-full object-cover sm:h-100 lg:h-full"
          />
        </div>

        {/* Information */}
        <div className="rounded-3xl bg-primary p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-widest sm:text-sm">
            Powerful & Ancient
          </p>

          <h3 className="mt-3 text-2xl font-bold sm:mt-4 sm:text-3xl">
            Built for Survival
          </h3>

          <p className="mt-4 text-sm leading-6">
            Rhinos have roamed the earth for millions of years, making them one
            of the oldest groups of large mammals on our planet. Their thick
            skin, powerful bodies, and incredible sense of smell make them
            remarkably well-adapted to life in the wild. But even these
            formidable animals face serious threats from habitat loss and
            poaching.
          </p>

          <ul className="mt-6 space-y-3 border-t border-white/20 pt-6 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-xl">🦏</span>
              <span>One of the world's largest land mammals</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl">🌿</span>
              <span>Powerful herbivores built to survive on vegetation</span>
            </li>

            <li className="flex items-start gap-3">
              <span className="text-xl">🛡️</span>
              <span>Protected by conservation programmes around the world</span>
            </li>
          </ul>
        </div>

        {/* Rhino Facts */}
        <div className="rounded-3xl bg-accent p-6 text-primary sm:p-8">
          <p className="text-xs uppercase tracking-widest sm:text-sm">
            Rhino Facts
          </p>

          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-6 sm:gap-y-8">
            {rhinoFacts.map(({ fact, description }) => (
              <div key={fact}>
                <p className="text-2xl font-bold sm:text-3xl">{fact}</p>

                <p className="mt-1 text-xs leading-5 sm:text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAnimal;
