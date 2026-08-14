import { FaCarrot, FaHeartbeat, FaLeaf } from "react-icons/fa";

const care = [
  {
    title: "Daily Nutrition",
    text: "Every animal receives a carefully prepared diet tailored to their individual needs.",
    icon: FaCarrot,
  },
  {
    title: "Health & Wellness",
    text: "Our dedicated team provides regular health checks and veterinary care.",
    icon: FaHeartbeat,
  },
  {
    title: "Enrichment",
    text: "Purposeful activities and natural environments encourage healthy, natural behaviours.",
    icon: FaLeaf,
  },
];

function AnimalCare() {
  return (
    <section className="bg-stone-50 px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-dm text-sm font-semibold uppercase tracking-widest text-leaf">
            Animal Care
          </p>

          <h2 className="mt-3 font-kavoon text-3xl text-heading md:text-4xl">
            Caring for Every Animal
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-dm text-earth">
            From nutritious meals to daily enrichment, our team works to create
            a safe and healthy environment for every animal.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {care.map(({ title, text, icon: Icon }, index) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-2xl bg-white p-8 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Icon />
              </div>

              <h3 className="mt-5 font-kavoon text-xl text-heading">{title}</h3>

              <p className="mt-3 font-dm leading-relaxed text-earth">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AnimalCare;
