"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const LightningFastPayments = () => {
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
    <section className="max-w-screen-xl mx-auto px-6 py-20 space-y-11 overflow-hidden">
      <div className="rounded-[32px] pt-16 pb-12 md:pb-24 bg-[url('/assets/images/radial-gradient-bg.png')] bg-cover bg-no-repeat bg-center section-one">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 max-w-[987px] mx-auto px-6">
          <div className="w-full section-one-left">
            <Image
              src="/assets/images/lightning-fast-payment.png"
              className="mx-auto md:mx-0"
              width={300}
              height={300}
              alt="payment"
            />
          </div>

          <div className="w-full text-[#FFFFFF] md:pb-9 mt-6 md:mt-0 text-center md:text-left section-one-right">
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
            <p className="mt-4 md:mt-11 md:text-xl md:leading-6">
              With secure transactions, withdraw directly to your bank account
              in under 2 minutes.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] pt-16 pb-12 md:pb-24 bg-[url('/assets/images/radial-gradient-bg.png')] bg-cover bg-no-repeat bg-center section-two">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 relative z-10 max-w-[987px] mx-auto px-6">
          <div className="w-full section-two-left">
            <Image
              src="/assets/images/maximum-value-giftcard.svg"
              className="mx-auto md:mx-0"
              width={300}
              height={300}
              alt="max-value"
            />
          </div>

          <div className="w-full text-[#FFFFFF] md:pb-9 mt-6 md:mt-0 text-center md:text-left section-two-right">
            <h3 className="text-3xl leading-[110%] md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Maximum
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Value,{" "}
              </span>
              <br className="hidden md:block" />
              Every trade
            </h3>
            <p className="mt-4 md:mt-11 md:text-xl md:leading-6">
              Sell your gift cards for the highest rates in Nigeria and earn
              cashback rewards on every transaction.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] pt-16 pb-12 md:pb-24 bg-[url('/assets/images/radial-gradient-bg.png')] bg-cover bg-no-repeat bg-center section-three">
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

          <div className="w-full text-[#FFFFFF] md:pb-9 mt-6 md:mt-0 text-center md:text-left section-three-right">
            <h3 className="text-3xl leading-[110%] md:text-[64px] md:leading-[64px] lg:text-[80px] lg:leading-[80px]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                All-In-One
              </span>
              <br />
              Convenience
            </h3>
            <p className="mt-4 md:mt-11 md:text-xl md:leading-6">
              Pay bills online, top-up airtime, buy data, and settle utility
              bills—all in one app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LightningFastPayments;
