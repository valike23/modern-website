"use client";

import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";

const Activities = () => {
  const images = [
    "watching-soccer",
    "playing-game",
    "eating-late",
    "couples-streaming",
    "doing-makeup",
    "man-on-phone",
    "woman-on-phone",
    "conference-call",
    "watching-movie",
  ];
  return (
    <section className="my-12 md:my-28">
      <Swiper
        modules={[Autoplay]}
        speed={3000}
        spaceBetween={8}
        slidesPerView={1}
        autoplay={{ delay: 0, disableOnInteraction: false }}
        loop={true}
        freeMode
        breakpoints={{
          450: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className="h-56">
              <Image
                src={`/assets/images/bill-activities/${image}.png`}
                alt={image}
                width={450}
                height={450}
                className="h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Activities;
