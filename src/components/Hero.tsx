import heroVideo from "../assets/videos/hero-video.mp4";
import { Link } from "react-router-dom";

type Button = {
  name: string;
  link: string;
};

const buttons: Button[] = [
  {
    name: "Plan Your Visit",
    link: "/",
  },
  {
    name: "Explore Animals",
    link: "/animals",
  },
];

function Hero() {
  return (
    <section className="relative h-screen">
      <div>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-screen object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-3">
        <h1 className="text-5xl text-accent font-bold">
          Discover Wildlife Like Never Before
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-200">
          Experience unforgettable encounters with animals from around the
          world. Wander through immersive habitats, enjoy family-friendly
          attractions, and learn about conservation efforts that help protect
          wildlife for generations to come.
        </p>

        <div className="flex gap-3">
          {buttons.map(({ name, link }) => (
            <Link
              key={name}
              to={link}
              className="
              mt-8 rounded-full 
              bg-white/15 border border-white/25 
              backdrop-blur-xs px-6 py-3 
              font-semibold text-white 
              hover:bg-emerald-700 hover:text-accent transition"
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
