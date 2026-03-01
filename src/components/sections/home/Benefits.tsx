"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const Benefits = () => {
  useGSAP(() => {
    // const tl = gsap.timeline();

    gsap.from(".section-two", {
      scrollTrigger: {
        trigger: ".section-two",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      filter: "blur(10px)",
    });

    gsap.from(".section-three", {
      scrollTrigger: {
        trigger: ".section-three",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 1,
      },
      filter: "blur(10px)",
    });
  });
  return (
    <section className="relative">
      <div
        className="min-h-[90vh] py-16 px-6 sticky top-6 md:top-12 flex items-center"
        style={{
          backgroundImage:
            "url(/assets/images/benefit-bg.png), linear-gradient(to bottom, #FFFAF5, #FFFFFF)",
        }}
      >
        <div className="max-w-screen-lg mx-auto flex flex-col md:flex-row">
          <div className="rounded-[29px] overflow-hidden h-[340px] md:h-[480px] lg:h-[540px] w-full md:w-1/2">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source
                src="https://res.cloudinary.com/tjconnect/video/upload/v1768971778/features_gif_1_gvx0ue.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div
            className="w-full md:w-[55%] py-14 md:py-20 rounded-[34px] relative -mt-14 md:-ml-14 md:mt-0 z-10 shadow-[inset_0px_0px_28.6px_0px_#E0860040] bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url(/assets/images/benefit-1-bg.png)" }}
          >
            <div className="px-8 md:px-12">
              <h2 className="text-3xl md:text-5xl lg:text-[64px] lg:leading-[60px] text-[#242424]">
                Built For <br className="hidden md:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                  Trust <br className="md:hidden" />
                </span>{" "}
                And <br className="hidden md:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                  Security
                </span>
              </h2>

              <p className="mt-5 lg:mt-16 text-[#666666] md:text-xl leading-[24px] relative z-10">
                Your assets are safe with us—every transaction is secured with
                OTP verification and advanced encryption. Plus, no hidden fees.
                What you see is what you get.
              </p>
            </div>
            <div className="hidden sm:block absolute top-0 right-0">
              <Image
                src="/assets/images/3d-shield.svg"
                alt="shield"
                width={100}
                height={100}
              />
            </div>
            <div className="sm:hidden absolute top-0 right-0">
              <Image
                src="/assets/images/3d-shield.svg"
                alt="shield"
                width={58}
                height={58}
              />
            </div>
            <div className="hidden sm:block absolute bottom-0 left-12">
              <Image
                src="/assets/images/3d-lock.svg"
                alt="lock"
                width={100}
                height={100}
              />
            </div>
            <div className="sm:hidden absolute bottom-0 left-0">
              <Image
                src="/assets/images/3d-lock.svg"
                alt="lock"
                width={58}
                height={58}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="min-h-[90vh] py-16 px-6 sticky top-6 md:top-12 flex items-center section-two"
        style={{
          backgroundImage:
            "url(/assets/images/benefit-bg.png), linear-gradient(to bottom, #FBFCFF, #FFFFFF)",
        }}
      >
        <div className="max-w-screen-lg mx-auto flex flex-col md:flex-row-reverse">
          <div
            className="rounded-[29px] overflow-hidden bg-cover bg-center h-[340px] md:h-[480px] lg:h-[540px] w-full md:w-1/2"
            style={{
              backgroundImage:
                "url(https://res.cloudinary.com/dyqxhecge/image/upload/f_auto,q_auto/v1/website/dmxvfkygl7kkausrwrme)",
            }}
          ></div>

          <div
            className="w-full md:w-[55%] py-14 md:py-20 rounded-[34px] relative -mt-14 md:-mr-14 md:mt-0 z-10 shadow-[inset_0px_0px_28.6px_0px_#0034E040] bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url(/assets/images/benefit-2-bg.png)" }}
          >
            <div className="px-8 md:px-12">
              <h2 className="text-3xl md:text-5xl lg:text-[64px] lg:leading-[60px] text-[#242424]">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#405393] to-[#D4DAF1]">
                  Speed <br className="hidden md:block" />
                </span>{" "}
                You <br className="md:hidden" /> Can{" "}
                <br className="hidden md:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#405393] to-[#D4DAF1]">
                  Count On
                </span>
              </h2>

              <p className="mt-5 lg:mt-16 text-[#666666] md:text-xl leading-[24px] relative z-10">
                Get cash in minutes, not hours. Payouts are processed quickly,
                and withdrawals take under 2 minutes with good network
                conditions. No waiting, no delays.
              </p>
            </div>
            <div className="hidden sm:block absolute top-4 right-0">
              <Image
                src="/assets/images/3d-money.svg"
                alt="money"
                width={100}
                height={100}
              />
            </div>
            <div className="sm:hidden absolute top-0 right-0">
              <Image
                src="/assets/images/3d-money.svg"
                alt="money"
                width={70}
                height={70}
              />
            </div>

            <div className="hidden sm:block absolute bottom-0 left-3">
              <Image
                src="/assets/images/rocket.svg"
                alt="lock"
                width={80}
                height={80}
              />
            </div>
            <div className="sm:hidden absolute bottom-0 left-0">
              <Image
                src="/assets/images/rocket.svg"
                alt="lock"
                width={58}
                height={58}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="min-h-[90vh] py-16 px-6 sticky top-6 md:top-12 flex items-center section-three"
        style={{
          backgroundImage:
            "url(/assets/images/benefit-bg.png), linear-gradient(to bottom, #F2FDF5, #FFFFFF)",
        }}
      >
        <div className="max-w-screen-lg mx-auto flex flex-col md:flex-row">
          <div
            className="rounded-[29px] overflow-hidden bg-cover bg-center h-[340px] md:h-[480px] lg:h-[540px] w-full md:w-1/2"
            style={{
              backgroundImage:
                "url(https://res.cloudinary.com/dyqxhecge/image/upload/f_auto,q_auto/v1/website/mtmj1so80ketd79zibhu)",
            }}
          ></div>

          <div
            className="w-full md:w-[55%] py-14 md:py-20 rounded-[34px] relative -mt-14 md:-ml-14 md:mt-0 z-10 shadow-[inset_0px_0px_28.6px_0px_#3CE00040] bg-cover bg-center overflow-hidden"
            style={{ backgroundImage: "url(/assets/images/benefit-3-bg.png)" }}
          >
            <div className="px-8 md:px-12">
              <h2 className="text-3xl md:text-5xl lg:text-[64px] lg:leading-[60px] text-[#242424]">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#16762E] to-[#79D28F]">
                  Easy To Use,
                  <br />
                </span>{" "}
                Even For <br />
                First-Timers
              </h2>

              <p className="mt-5 lg:mt-16 text-[#666666] md:text-xl leading-[24px] relative z-10">
                From setting up your account to earning rewards, Dtunes makes
                trading digital assets simple. Enjoy competitive rates, juicy
                rewards, and a platform anyone can master.
              </p>
            </div>
            <div className="hidden sm:block absolute bottom-0 left-5">
              <Image
                src="/assets/images/3d-gift.svg"
                alt="lock"
                width={75}
                height={75}
              />
            </div>

             <div className="sm:hidden absolute bottom-0 -left-3">
              <Image
                src="/assets/images/3d-gift.svg"
                alt="lock"
                width={65}
                height={65}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
