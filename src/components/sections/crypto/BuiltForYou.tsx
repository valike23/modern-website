"use client";

import Button from "@/components/global/Button";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const BuiltForYou = () => {
  const array = [
    "usdc-coin",
    "bitcoin",
    "usdt-coin",
    "ethereum-coin",
    "binance-coin",
    "solana-coin",
    "dydx-coin",
  ] as string[];

  useGSAP(() => {
    if (window.innerWidth < 768) return;

    gsap.from(".section-text", {
      scrollTrigger: {
        trigger: ".section-container",
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
      y: 480,
      ease: "power1.inOut",
    });
  });

  return (
    <section className="section-container">
      <div className="max-w-screen-xl mx-auto px-6 py-20 text-[#242424] text-center space-y-7 md:space-y-12 section-text">
        <h2 className="text-[32px] md:text-[72px] leading-[118%] md:leading-[64px] lg:text-[88px] lg:leading-[90px] tracking-normal max-w-[308px] mx-auto md:max-w-none capitalize">
          Cryptocurrency trading that’s{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            built for you
          </span>
        </h2>
        <p className="max-w-[736px] mx-auto md:text-xl tracking-normal">
          With Dtunes, you can sell Bitcoin, Ethereum, USDT and more for Naira,
          pay bills online, and get top market rates, with just a few steps,
          even if it’s your first time.
        </p>

        <div className="flex justify-center">
          <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="sm" variant="black">
            Download Dtunes App
          </Button>
        </div>
      </div>

      <div className="mt-10 md:mt-16 flex justify-between relative h-64">
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          loop={true}
          slidesPerView={2}
          centeredSlides={true}
          coverflowEffect={{
            rotate: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
            scale: 0.8,
          }}
          breakpoints={{
            768: { slidesPerView: 4, centeredSlides: true },
            1024: { slidesPerView: 5, centeredSlides: true },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          initialSlide={1}
          spaceBetween={24}
        >
          {array.map((image, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <Image
                  loading="lazy"
                  src={`/assets/images/${image}.svg`}
                  className={`${!isActive ? "filter blur-sm" : ""}`}
                  alt="bitcoin"
                  width={290}
                  height={100}
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BuiltForYou;
