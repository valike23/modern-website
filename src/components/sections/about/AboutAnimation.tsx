"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const AboutAnimation = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".first",
        start: "top bottom",
        scrub: 1,
      },
    });
    tl.from(".first-text", {
      y: 200,
      duration: 0.1,
      opacity: 0,
      ease: "power1.out",
    })
      .from(".first-image", {
        y: 300,
        duration: 0.1,
        opacity: 0,
      })
      .from(".first-text-2", {
        y: 200,
        duration: 0.1,
        opacity: 0,
      })
      .from(".second-image", {
        y: 100,
        duration: 0.1,
        opacity: 0,
      })
      .from(".second-text", {
        y: 200,
        duration: 0.1,
        opacity: 0,
      })
      .from(".third-text", {
        y: 200,
        duration: 0.1,
        opacity: 0,
      })
      .from(".third-image", {
        y: 300,
        duration: 0.1,
        opacity: 0,
      });
  });

  return (
    <section className="py-40">
      <div className="flex flex-col items-center gap-24 md:gap-6">
        <div className="relative first">
          <div className="absolute z-10 bottom-[60%] md:bottom-[30%] -left-[50%] md:-left-48 lg:-left-72 md:w-64 h-full lg:w-[334px] lg:h-[304px] bg-gradient-to-t from-[#FFE7EA]/15 to-[#FFF5E3]/15 rounded-3xl text-[#534A41] text-2xl md:text-4xl lg:text-[64px] leading-[84%] flex items-end pb-6 md:pb-11 p-11 backdrop-blur-[18.5px] mb-6 md:mb-0 first-text">
            Let’s <br /> face it
          </div>
          <Image
            loading="lazy"
            src="/assets/images/before-dtunes.png"
            className="first-image hidden md:block"
            alt="before"
            width={400}
            height={400}
          />

          <Image
            loading="lazy"
            src="/assets/images/before-dtunes.png"
            className="first-image md:hidden"
            alt="before"
            width={189}
            height={189}
          />

          <div className="absolute z-10 top-[60%] md:top-1/3 -right-[35%] md:-right-48 lg:-right-72 max-w-40 md:max-w-sm md:w-64 lg:w-[334px] lg:h-[274px] bg-gradient-to-t from-[#E7F2FF7A] to-[#FFF5E3D1] rounded-3xl text-[#534A41] flex items-end p-4 md:p-9 backdrop-blur-[18.5px] mt-6 md:mt-0 first-text-2">
            <p className="text-xs md:text-base lg:text-xl lg:leading-[148%]">
              “Trading gift cards or crypto on most platforms feels like the
              system is stacked against you and designed to frustrate instead of
              help.”
            </p>
          </div>
        </div>

        <div className="relative second">
          <Image
            loading="lazy"
            src="/assets/images/finding-dtunes.png"
            className="second-image hidden md:block"
            alt="before"
            width={400}
            height={400}
          />

          <Image
            loading="lazy"
            src="/assets/images/finding-dtunes-mobile.png"
            className="second-image md:hidden"
            alt="before"
            width={189}
            height={189}
          />

          <div className="absolute z-10 top-3/4 md:top-1/3 -left-1/2 md:-left-48 lg:-left-72 max-w-48 md:max-w-sm md:w-64 lg:w-[334px] lg:h-[314px] bg-gradient-to-l md:bg-gradient-to-t from-[#FFE7EA]/60 to-[#FFF5E3]/60 md:from-[#FFE7EA]/15 md:to-[#FFF5E3]/15 rounded-3xl text-[#534A41] px-4 py-6 md:px-8 md:py-12 backdrop-blur-[18.5px] second-text">
            <p className="text-xs md:text-base lg:text-xl lg:leading-[148%]">
              We’ve been there, too. And frankly, we were tired of it. So, we
              decided to flip the script by building a platform we would enjoy
              using and building exciting benefits into it.
            </p>
          </div>
        </div>

        <div className="relative z-20 third">
          <Image
            loading="lazy"
            src="/assets/images/enjoying-dtunes.png"
            className="third-image hidden md:block"
            alt="before"
            width={400}
            height={400}
          />

          <Image
            loading="lazy"
            src="/assets/images/enjoying-dtunes.png"
            className="third-image md:hidden"
            alt="before"
            width={189}
            height={189}
          />

          <div className="absolute z-10 -bottom-[65%] md:bottom-1/2 -right-[40%] md:-right-48 lg:-right-72 max-w-48 md:max-w-sm md:w-64 lg:w-[334px] lg:h-[270px] bg-gradient-to-t from-[#E7F2FF7A] to-[#FFF5E3B5] rounded-3xl text-[#534A41] p-4 md:px-5 md:py-7 backdrop-blur-[18.5px] third-text">
            <p className="text-xs md:text-base lg:text-xl leading-[148%] tracking-[-4%]">
              Dtunes takes the mess out of trading, the stress out of payments,
              and the guesswork out of crypto—so you get what you need when you
              need it. Fast, secure, and rewarding—all in one app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAnimation;
