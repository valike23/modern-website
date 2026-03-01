"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const CryptoBenefits = () => {
  useGSAP(() => {
    if (window.innerWidth < 768) return;

    gsap.from(".section-one-left", {
      scrollTrigger: {
        trigger: ".section-one",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: -500,
    });

    gsap.from(".section-one-right", {
      scrollTrigger: {
        trigger: ".section-one",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: 500,
    });

    gsap.from(".section-two-left", {
      scrollTrigger: {
        trigger: ".section-two",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: -500,
    });

    gsap.from(".section-two-right", {
      scrollTrigger: {
        trigger: ".section-two",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: 500,
    });

    gsap.from(".section-three-left", {
      scrollTrigger: {
        trigger: ".section-three",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: -500,
    });

    gsap.from(".section-three-right", {
      scrollTrigger: {
        trigger: ".section-three",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      x: 500,
    });
  });
  return (
    <section className="overflow-hidden">
      <div className="min-h-[620px] relative pt-16 section-one">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 max-w-[987px] mx-auto px-6">
          <div className="w-full section-one-left">
            <Image
              loading="lazy"
              src="/assets/images/lightning-fast-payment.png"
              className="mx-auto md:mx-0"
              width={300}
              height={300}
              alt="payment"
            />
          </div>

          <div className="w-full text-[#2D2D2D] pb-9 mt-4 md:mt-0 text-center md:text-left section-one-right">
            <h3 className="text-3xl leading-[110%] md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Lightning
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Fast{" "}
              </span>
              <br className="hidden md:block" />
              Payments
            </h3>
            <p className="mt-4 md:mt-11 md:text-xl mb-10 md:mb-0">
              Sell your crypto and withdraw cash to your bank in under 2
              minutes.
            </p>
          </div>
        </div>

        <div className="absolute inset-0 opacity-15 bg-gradient-to-b from-[#FF7403] via-[#FFD165] to-[#FFFFFF]">
          <Image
            loading="lazy"
            src="/assets/images/perspective-grid-bg.svg"
            className="mix-blend-color-dodge"
            layout="fill"
            objectFit="cover"
            alt="bg"
          />
        </div>

        <div className="absolute bottom-0 right-0 hidden md:block">
          <Image
            loading="lazy"
            src="/assets/images/yellow-lightning.png"
            width={280}
            height={280}
            alt="lightning"
          />
        </div>
      </div>

      <div className="min-h-[620px] relative pt-16 section-two">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 max-w-[987px] mx-auto px-6">
          <div className="w-full section-two-left">
            <Image
              loading="lazy"
              src="/assets/images/maximum-value.png"
              className="mx-auto md:mx-0"
              width={300}
              height={300}
              alt="value"
            />
          </div>

          <div className="w-full text-[#2D2D2D] pb-9 mt-4 md:mt-0 text-center md:text-left section-two-right">
            <h3 className="text-3xl leading-[110%] md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Maximum{" "}
              </span>
              <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Value{" "}
              </span>
              <br />
              Every trade
            </h3>
            <p className="mt-4 md:mt-11 md:text-xl mb-10 md:mb-0">
              Get market-leading rates for Bitcoin, Ethereum, USDT and more.
            </p>
          </div>
        </div>

        <div className="absolute inset-0 opacity-15 bg-gradient-to-b from-[#FF6565] via-[#FFA1F6] to-[#FFFFFF]">
          <Image
            src="/assets/images/perspective-grid-bg.svg"
            className="mix-blend-color-dodge"
            layout="fill"
            objectFit="cover"
            alt="bg"
          />
        </div>

        <div className="absolute bottom-0 right-0 hidden md:block">
          <Image
            src="/assets/images/max-value-arrow.png"
            width={280}
            height={280}
            alt="arrow"
          />
        </div>
      </div>

      <div className="min-h-[620px] relative pt-16 section-three">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 max-w-[987px] mx-auto px-6">
          <div className="w-full section-three-left">
            <Image
              src="/assets/images/pay-bills.png"
              className="mx-auto md:mx-0"
              width={300}
              height={300}
              alt="bills"
            />
          </div>

          <div className="w-full text-[#2D2D2D] pb-9 mt-4 md:mt-0 text-center md:text-left section-three-right">
            <h3 className="text-3xl leading-[110%] md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                All-In-One
              </span>
              <br />
              Convenience
            </h3>
            <p className="mt-4 md:mt-11 md:text-xl mb-10 md:mb-0">
              Convert crypto to cash, pay bills, top-up airtime, or purchase
              data—all in one app
            </p>
          </div>
        </div>

        <div className="absolute inset-0 opacity-15 bg-gradient-to-b from-[#FFD165] via-[#93FF65] to-[#FFFFFF]">
          <Image
            src="/assets/images/perspective-grid-bg.svg"
            className="mix-blend-color-dodge"
            layout="fill"
            objectFit="cover"
            alt="bg"
          />
        </div>

        <div className="absolute bottom-0 right-0 hidden md:block">
          <Image
            src="/assets/images/green-dollar-note.png"
            width={280}
            height={280}
            alt="dollar"
          />
        </div>
      </div>
    </section>
  );
};

export default CryptoBenefits;
