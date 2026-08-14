type Descriptions = { title: string; text: string };

const descriptions: Descriptions[] = [
  {
    title: "🕘 Opening Hours",
    text: "Open daily from 9:00 AM to 6:00 PM, including weekends and bank holidays. ",
  },
  {
    title: "🎟️ Tickets",
    text: "Book online in advance to enjoy quicker entry and exclusive discounts.",
  },
  {
    title: "🚗 Parking",
    text: "Free on-site parking with accessible spaces available near the entrance.",
  },
  {
    title: "🍽️ Food & Drinks",
    text: "Cafés, picnic areas, and family-friendly dining options are available throughout the park.",
  },
];

function PlanYourVisit() {
  return (
    <section className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-leaf">
            Plan Your Visit
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-900">
            Everything You Need for an Amazing Day Out
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
            From opening hours to ticket information, we've made planning your
            visit simple so you can spend more time enjoying unforgettable
            wildlife experiences.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {descriptions.map(({ title, text }, index) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlanYourVisit;
