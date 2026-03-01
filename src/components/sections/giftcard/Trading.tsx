"use client";

import Button from "@/components/global/Button";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import Link from "next/link";

const Trading = () => {
  const cards = [
    "amazon",
    "apple",
    "ebay",
    "google-play",
    "jcp",
    "nike",
    "razer",
    "sephora",
    "target",
    "vanilla",
    "visa",
    "walmart",
  ] as string[];
  return (
    <section className="mt-10">
      <div className="max-w-screen-xl mx-auto px-6 py-20 text-[#242424] text-center space-y-6 md:space-y-8 section-text">
        <h2 className="text-[32px] leading-[110%] md:text-[72px] md:leading-[64px] lg:text-[96px] lg:leading-[80px] tracking-tighter capitalize">
          Trading that’s <span className="text-[#FFD380]">music</span> <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            to your wallet
          </span>
        </h2>
        <div className="">
          <Image
            src="/assets/images/headphones-wallet.png"
            className="mx-auto -mt-12 md:-mt-24"
            width={650}
            height={450}
            alt="headphone"
          />
        </div>
        <p className="max-w-[736px] mx-auto text-base sm:text-xl tracking-tight">
          Turn your gift cards into instant cash faster than a DJ drops the
          beat. Dtunes lets you trade gift cards and cryptocurrency for instant
          cash, pay bills online, and get the best rates in Africa.
        </p>

        <div className="flex justify-center">
          <Link href="/rate-calculator">
            <Button spacing="sm" variant="black">
              See our rates
            </Button>
          </Link>
        </div>
      </div>

      <div className="mb-10 md:mb-0 md:mt-8">
        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          loop={true}
          slidesPerView={3}
          centeredSlides={true}
          coverflowEffect={{
            rotate: 30,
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
          spaceBetween={20}
        >
          {cards.map((card, index) => (
            <SwiperSlide key={index}>
              <Image
                src={`/assets/images/giftcards/${card}.png`}
                alt="bitcoin"
                width={290}
                height={100}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Trading;
