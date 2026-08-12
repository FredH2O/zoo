import Conservation from "../components/Conservation";
import FeaturedAnimal from "../components/FeaturedAnimal";
import Hero from "../components/Hero";
import PlanYourVisit from "../components/PlanYourVisit";
import ZooNews from "../components/ZooNews";

function Home() {
  return (
    <div className="relative">
      <Hero />
      <PlanYourVisit />
      <FeaturedAnimal />
      <Conservation />
      <ZooNews />
    </div>
  );
}

export default Home;
