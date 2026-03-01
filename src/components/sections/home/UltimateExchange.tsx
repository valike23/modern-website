"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

gsap.registerPlugin(useGSAP);

const UltimateExchange = () => {
  useGSAP(() => {
    gsap.to(".text", {
      xPercent: -262,
      repeat: -1,
      duration: 10,
      ease: "linear",
    });
  });
  return (
    <section className="md:pt-20 md:pb-16 text-[#242424] overflow-hidden">
      <div className="hidden md:block">
        <Swiper
          modules={[Autoplay]}
          speed={13000}
          autoplay={{ delay: 0, disableOnInteraction: false }}
          loop={true}
          freeMode
        >
          <SwiperSlide>
            <div className="text-[6.1vw] flex items-center gap-10 truncate">
              Your Ultimate{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Exchange Plug
              </span>
              <div className="flex-1">
                <Image
                  src="/assets/images/star-shape.svg"
                  alt="star"
                  width={80}
                  height={80}
                />
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="text-[6.1vw] flex items-center gap-10 truncate">
              Your Ultimate{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Exchange Plug
              </span>
              <div className="flex-1">
                <Image
                  src="/assets/images/star-shape.svg"
                  alt="star"
                  width={80}
                  height={80}
                />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <div className="text flex gap-28 md:hidden">
        <div className="text-[60px] flex items-center gap-10 whitespace-nowrap">
          Your Ultimate
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            Exchange Plug
          </span>
          <div className="shrink-0">
            <Image
              src="/assets/images/star-shape.svg"
              alt="star"
              width={80}
              height={80}
            />
          </div>
        </div>
        <div className="text-[60px] flex items-center gap-10 whitespace-nowrap">
          Your Ultimate
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            Exchange Plug
          </span>
          <div className="shrink-0">
            <Image
              src="/assets/images/star-shape.svg"
              alt="star"
              width={80}
              height={80}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UltimateExchange;
