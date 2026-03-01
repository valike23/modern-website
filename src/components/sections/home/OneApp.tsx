"use client";

import Button from "@/components/global/Button";
import Icon from "@/components/global/Icon";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const OneApp = () => {
  const services = [
    {
      name: "Crypto Trading",
      description:
        "Swap Bitcoin, Solana, and 70+ top coins instantly. No hidden fees. Just smooth, secure, and lightning-fast moves—like it should be.",
      icon: "crypto-trading",
      path: "/services/crypto-trading",
    },
   // {
   //   name: "Giftcard Trading",
   //   description:
    //    "Got gift cards? Flip them into real cash in seconds. We accept Apple, Amazon, Steam, Google Play, Sephora, eBay, and 50+ more—zero stress, all value.",
   //   icon: "giftcard-trading",
   //   path: "/services/giftcards",
   // },
    {
      name: "Bill Payment",
      description:
        "Pay for airtime, data, electricity, and other utilities from 20+ providers in Nigeria—fast, secure, and hassle-free plus  cash backs on every payment",
      icon: "bill-payment",
      path: "/services/bills-payment",
    },
    {
      name: "Virtual Cards",
      description: "Create and manage virtual payment cards for online use.",
      icon: "card",
      path: "/services/virtual-cards",
      badge: "Coming soon",
      image: "https://res.cloudinary.com/dyqxhecge/image/upload/v1769689159/v2/vcards_tuy0qm.png",
    },
  ];

  const assets = [
    //"itunes",
    "ethereum",
    //"steam",
    "t",
    //"google-play",
    "binance",
   // "visa",
    "ltc",
   // "apple-store",
   // "itunes",
    "ethereum",
   // "steam",
    "t",
   // "google-play",
    "binance",
    //"visa",
    "ltc",
   // "apple-store",
  ];

  useGSAP(() => {
    gsap.to(".mobile-cards", {
      xPercent: -500,
      repeat: -1,
      duration: 20,
      ease: 'linear'
    });

    if (window.innerWidth < 850) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".section-container",
        start: "top center",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    tl.from(".grid-item:nth-child(1)", { y: 200, opacity: 0, duration: 0.2 })
      .from(".grid-item:nth-child(2)", { y: 200, opacity: 0, duration: 0.2 })
      .from(".grid-item:nth-child(3)", { y: 200, opacity: 0, duration: 0.2 });

    gsap.from(".section-heading", {
      scrollTrigger: {
        trigger: ".section-container",
        start: "top bottom",
        end: "+=740",
        scrub: 1,
      },
      x: -800,
    });

    gsap.from(".section-image", {
      scrollTrigger: {
        trigger: ".section-container",
        start: "top center",
        end: "bottom bottom",
        scrub: 1,
      },
      x: 600,
    });

    gsap.to(".cards", {
      scrollTrigger: {
        trigger: ".section-container",
        start: "bottom bottom",
        end: "+=1000",
        pin: true,
        anticipatePin: 1,
        scrub: 1,
      },
      x: -1000,
    });
  });
  return (
    <section className="pt-16 mb-20 relative overflow-hidden section-container">
      <div className="max-w-screen-xl mx-auto px-6 relative z-10">
        <h2 className="text-[40px] leading-[97%] max-w-[215px] md:max-w-none md:text-[72px] md:leading-[64px] lg:text-[96px] lg:leading-[93%] tracking-tighter section-heading">
          One Platform, <br />
          <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559] max-w-fit pr-1 pb-1">
            More Possibilities
          </p>
        </h2>

        <div className="md:hidden mt-16 relative left-0">
          <div className="flex gap-5 w-full scale-75 mobile-cards">
            {assets.map((asset, index) => (
              <Image
                key={index}
                className="w-full opacity-60 relative -left-32"
                src={`/assets/images/trade-assets/${asset}.svg`}
                alt={asset}
                width={100}
                height={100}
              />
            ))}
          </div>

          <div className="absolute -bottom-3 -right-6 z-20 md:hidden">
            <Image
              src="/assets/images/man-with-vr.png"
              alt="man-with-vr"
              height={240}
              width={240}
            />
          </div>

          <div className="absolute bottom-0 -inset-x-6 z-20 h-32 bg-gradient-to-b from-[#FFFFFF00] to-[#FFFFFF]"></div>
        </div>

        <div className="mt-12 sm:mt-20 max-w-[1034px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#F8F8F8] rounded-2xl p-6 md:p-8 grid-item relative overflow-hidden"
              >
                <div className="flex md:flex-col items-start gap-5">
                  <Icon name={service.icon} size={10} />
                  <div className="sm:min-h-72 flex flex-col flex-1 relative z-10">
                    <h3 className="mt-0 md:mt-[30px] text-2xl md:text-[32px] leading-[98%] bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                      {service.name}
                    </h3>

                    {service.badge && (
                      <div className="mt-2.5 md:mt-3">
                        <Image
                          src="https://res.cloudinary.com/dyqxhecge/image/upload/v1770278811/v2/Cash_backwewet_sxgiuq.png"
                          alt="Coming soon"
                          width={120}
                          height={40}
                          className="h-auto"
                        />
                      </div>
                    )}

                    {!service.badge && (
                      <p className="text-base md:text-lg text-[#666666] leading-[132%] mt-3 md:mt-3.5">
                        {service.description}
                      </p>
                    )}
                    {!service.badge && (
                      <div className="mt-4 md:mt-auto relative z-10">
                        <Link href={service.path}>
                          <Button variant="black">
                            Learn more <Icon name="arrow-right" size={4} />
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>

                  {service.image && (
                    <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-0 overflow-visible">
                      <div className="relative translate-y-[5%]">
                        <Image
                          src={service.image}
                          alt="virtual card"
                          width={250}
                          height={100}
                          className="object-contain w-[180px] h-auto sm:w-[220px] md:w-[300px] md:h-auto"
                        />
                      </div>
                      <Image
                        src="https://res.cloudinary.com/dyqxhecge/image/upload/v1770279732/v2/Rectangle_12978_ejjoof.png"
                        alt=""
                        width={250}
                        height={100}
                        className="absolute bottom-0 left-0 right-0 w-full h-auto object-cover z-10"
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:flex gap-5 mt-28 opacity-60 cards hidden">
          {assets.map((asset, index) => (
            <Image
              key={index}
              className="w-full"
              src={`/assets/images/trade-assets/${asset}.svg`}
              alt={asset}
              width={120}
              height={120}
            />
          ))}
        </div>
      </div>

      <div className="absolute -bottom-5 right-0 hidden lg:block section-image z-10">
        <Image
          src="/assets/images/man-with-vr.png"
          alt="man-with-vr"
          height={450}
          width={450}
        />
      </div>

      <div className="absolute bottom-0 inset-x-0 z-10 h-48 bg-gradient-to-b from-[#FFFFFF00] to-[#FFFFFF] hidden md:block"></div>
    </section>
  );
};

export default OneApp;
