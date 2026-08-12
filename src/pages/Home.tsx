import Conservation from "../components/Conservation";
import FeaturedAnimal from "../components/FeaturedAnimal";
import Hero from "../components/Hero";
import PlanYourVisit from "../components/PlanYourVisit";

function Home() {
  return (
    <div className="relative">
      <Hero />
      <PlanYourVisit />
      <FeaturedAnimal />
      <Conservation />
    </div>
  );
}

export default Home;
