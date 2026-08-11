function About() {
  return (
    <section className="bg-background px-6 py-36 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-3xl">
          <h1 className="font-kavoon text-3xl text-heading md:text-4xl">
            About Our Zoo
          </h1>
          <p className="mt-4 font-dm text-lg text-earth">
            More than an attraction — a sanctuary dedicated to conservation,
            education, and giving every animal in our care a life worth living.
          </p>
        </div>

        {/* Story */}
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-kavoon text-xl text-heading">Our Story</h2>
            <p className="mt-3 font-dm leading-relaxed text-heading/80">
              Founded with a simple belief — that people protect what they love,
              and they love what they understand — our zoo has grown from a
              small rescue center into a home for hundreds of animals across
              dozens of species. Every habitat here is designed to reflect the
              wild, not replace it.
            </p>
          </div>
          <div>
            <h2 className="font-kavoon text-xl text-heading">Our Mission</h2>
            <p className="mt-3 font-dm leading-relaxed text-heading/80">
              We're committed to conservation-first care, rehabilitating injured
              and endangered species, supporting breeding programs, and
              educating visitors of all ages on the role they play in protecting
              biodiversity.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-y border-sand py-10 md:grid-cols-4">
          <div className="text-center">
            <p className="font-kavoon text-3xl text-primary">150+</p>
            <p className="mt-1 font-dm text-sm text-earth">Species</p>
          </div>
          <div className="text-center">
            <p className="font-kavoon text-3xl text-primary">40</p>
            <p className="mt-1 font-dm text-sm text-earth">Acres of habitat</p>
          </div>
          <div className="text-center">
            <p className="font-kavoon text-3xl text-primary">25+</p>
            <p className="mt-1 font-dm text-sm text-earth">Years of care</p>
          </div>
          <div className="text-center">
            <p className="font-kavoon text-3xl text-primary">1,200+</p>
            <p className="mt-1 font-dm text-sm text-earth">Animals rescued</p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h2 className="font-kavoon text-xl text-heading">
            What We Stand For
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 md:grid-rows-3">
            {/* Featured card — Conservation, spans full height on the left */}
            <div className="rounded-xl border border-sand bg-white/50 p-8 md:row-span-2">
              <h3 className="font-kavoon text-lg text-heading">Conservation</h3>
              <p className="mt-3 font-dm leading-relaxed text-earth">
                Partnering with global programs to protect endangered species
                and their natural habitats. It's the reason our zoo exists —
                every exhibit, every program, every rescue traces back to this.
                From breeding initiatives for critically endangered animals to
                field research supporting wild populations, we see ourselves as
                one link in a much larger effort — one that only works when
                zoos, scientists, and local communities work together toward the
                same goal.
              </p>
            </div>

            {/* Education — top right */}
            <div className="rounded-xl border border-sand bg-white/50 p-6 ">
              <h3 className="font-dm font-semibold text-heading">Education</h3>
              <p className="mt-2 font-dm text-sm leading-relaxed text-earth">
                Hands-on programs for schools and families that build lasting
                connections with wildlife.
              </p>
            </div>

            {/* Animal Welfare — bottom right */}
            <div className="rounded-xl border border-sand bg-white/50 p-6 md:row-span-2">
              <h3 className="font-dm font-semibold text-heading">
                Animal Welfare
              </h3>
              <p className="mt-2 font-dm text-sm leading-relaxed text-earth">
                Habitats and enrichment designed around each species' natural
                behaviors and needs. Our animal care team works alongside
                veterinarians and behavioral specialists to create environments
                that encourage natural movement, foraging, and social bonds —
                because welfare isn't just about survival, it's about animals
                being able to thrive the way they would in the wild.
              </p>
            </div>

            <div className="rounded-xl border border-sand bg-white/50 p-6">
              <h3 className="font-dm font-semibold text-heading">
                Sustainability
              </h3>
              <p className="mt-2 font-dm text-sm leading-relaxed text-earth">
                Solar-powered exhibits, water reclamation, and zero-waste
                initiatives that keep our footprint as light as the habitats we
                protect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
