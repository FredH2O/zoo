import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import ZooNewsCard from "./ZooNewsCard";
import elephantImage from "../assets/images/elephantImage.jpg";
import savannahImage from "../assets/images/savannahImage.jpg";
import rhinoImage from "../assets/images/rhinoImage.jpg";
import familyImage from "../assets/images/familyImage.jpg";
import keeperImage from "../assets/images/keeperImage.jpg";

type NewsItem = {
  title: string;
  description: string;
  image: string;
  date: string;
};

const news: NewsItem[] = [
  {
    title: "A New Arrival",
    description:
      "Meet the newest member of our zoo family and discover how our team is helping them settle into their new home.",
    image: elephantImage,
    date: "August 12, 2026",
  },
  {
    title: "Protecting Our Rhinos",
    description:
      "Learn how our conservation efforts are helping protect rhinos and raise awareness about the challenges they face in the wild.",
    image: rhinoImage,
    date: "August 8, 2026",
  },
  {
    title: "A Day on the Savanna",
    description:
      "Take a closer look at life on the savanna and discover what our animals get up to throughout the day.",
    image: savannahImage,
    date: "August 3, 2026",
  },
  {
    title: "Family Weekend at the Zoo",
    description:
      "Join us for a weekend packed with animal talks, educational activities, and plenty of family-friendly fun.",
    image: familyImage,
    date: "July 28, 2026",
  },
  {
    title: "Meet Our Keepers",
    description:
      "Go behind the scenes and meet the dedicated keepers who care for our animals every day.",
    image: keeperImage,
    date: "July 22, 2026",
  },
];

function ZooNews() {
  return (
    <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Latest Updates
          </p>

          <h2 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
            News From The Zoo
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
            Discover the latest stories, animal updates, events, and
            conservation news from around the zoo.
          </p>
        </div>

        {/* News carousel */}
        <Swiper
          modules={[Autoplay, Navigation]}
          navigation
          spaceBetween={16}
          slidesPerView={1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {news.map(({ title, description, image, date }) => (
            <SwiperSlide key={title}>
              <ZooNewsCard
                title={title}
                description={description}
                image={image}
                date={date}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default ZooNews;
