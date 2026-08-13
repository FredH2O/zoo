import meetTheTeamImage from "../assets/images/MeetTheTeam.jpg";

function MeetTheTeam() {
  return (
    <section className="relative h-[70vh] overflow-hidden">
      {/* Image */}
      <img
        src={meetTheTeamImage}
        alt="Meet our animal keepers"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Shade */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-white">
        <div className="max-w-2xl text-center">
          <h2 className="mb-5 font-kavoon text-5xl text-accent md:text-6xl">
            MEET OUR KEEPERS
          </h2>

          <div className="mx-auto flex max-w-xl gap-4 text-left">
            <span className="block h-24 w-px shrink-0 bg-white/70"></span>

            <p className="text-lg leading-relaxed md:text-xl">
              From preparing meals to monitoring their health, our animal
              keepers work every day to make sure every animal receives the care
              and attention it needs.
            </p>
          </div>

          <button className="mt-8 rounded-full bg-accent px-6 py-3 font-semibold text-white transition hover:scale-105 hover:brightness-110">
            Meet Our Awesome Team →
          </button>
        </div>
      </div>
    </section>
  );
}

export default MeetTheTeam;
