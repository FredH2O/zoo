import { useState } from "react";
import { MasonryPhotoAlbum } from "react-photo-album";
import "react-photo-album/masonry.css";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { Photo } from "react-photo-album";

import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";
import img5 from "../assets/images/5.jpg";
import img6 from "../assets/images/6.jpg";
import img7 from "../assets/images/7.jpg";
import img8 from "../assets/images/8.jpg";
import img9 from "../assets/images/9.jpg";
import img10 from "../assets/images/10.jpg";
import img11 from "../assets/images/11.jpg";
import img12 from "../assets/images/12.jpg";
import img13 from "../assets/images/13.jpg";
import DiscoverMore from "../components/DiscoverMore";
import AnimalCare from "../components/AnimalCare";

const photos: Photo[] = [
  { src: img1, width: 800, height: 900 },
  { src: img2, width: 800, height: 900 },
  { src: img3, width: 800, height: 900 },
  { src: img4, width: 700, height: 900 },
  { src: img5, width: 800, height: 900 },
  { src: img6, width: 900, height: 800 },
  { src: img7, width: 900, height: 1200 },
  { src: img8, width: 900, height: 920 },
  { src: img9, width: 900, height: 900 },
  { src: img10, width: 800, height: 900 },
  { src: img11, width: 800, height: 900 },
  { src: img12, width: 800, height: 900 },
  { src: img13, width: 800, height: 800 },
];

function Animals() {
  const [index, setIndex] = useState<number>(-1);

  return (
    <section className="min-h-screen bg-background px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl pt-15">
        <h1 className="font-kavoon text-3xl text-heading md:text-4xl">
          See our Animals in their natural habitat
        </h1>
        <p className="mt-3 font-dm text-earth">
          Take a closer look at who calls the zoo home.
        </p>

        <div className="mt-10">
          <MasonryPhotoAlbum
            photos={photos}
            spacing={12}
            onClick={({ index }: { index: number }) => setIndex(index)}
            render={{
              image: (props) => (
                <img
                  {...props}
                  loading="lazy"
                  decoding="async"
                  style={{ ...props.style, objectFit: "cover" }}
                  className="rounded-xl border border-sand shadow-sm transition duration-300 hover:opacity-90"
                />
              ),
            }}
          />
          <DiscoverMore />
        </div>
        <AnimalCare />
        <Lightbox
          slides={photos}
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
          styles={{
            container: { backgroundColor: "rgba(16, 42, 31, 0.95)" },
          }}
        />
      </div>
    </section>
  );
}

export default Animals;
