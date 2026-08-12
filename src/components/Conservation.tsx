import conservationImage from "../assets/images/conservationImage.jpg";

const Conservation = () => {
  return (
    <section className="flex justify-center px-6 py-20 bg-sand w-full">
      <div className="grid max-w-7xl overflow-hidden rounded-3xl bg-primary md:grid-cols-2">
        {/* Image */}
        <div className="min-h-100">
          <img
            src={conservationImage}
            alt="Elephant walking through a natural habitat"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-8 text-white md:p-12">
          <p className="text-sm uppercase tracking-widest text-accent">
            Protecting Wildlife
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Conservation Starts With Us
          </h2>

          <p className="mt-6 leading-7 text-white/80">
            Our commitment to wildlife goes far beyond the zoo. Through
            conservation, education, and partnerships with organisations around
            the world, we work to protect endangered species and preserve the
            habitats they depend on.
          </p>

          <p className="mt-4 leading-7 text-white/80">
            Every visit helps support a future where wildlife can thrive for
            generations to come.
          </p>

          <div className="mt-8">
            <button className="rounded-full bg-accent px-6 py-3 font-semibold text-primary transition hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Conservation;
