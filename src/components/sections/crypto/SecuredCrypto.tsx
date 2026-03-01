"use client";

import Icon from "@/components/global/Icon";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Button from "@/components/global/Button";

const SafeAndSecure = () => {
  const lists = [
    {
      icon: "verified",
      title: "Verified Accounts Only",
      description:
        "Everyone goes through a quick email check, then BVN/NIN or ID to unlock higher limits and full access.",
    },
    {
      icon: "real-time",
      title: "Real-Time Alerts",
      description:
        "Get notified the moment money hits or leaves your wallet. You're always in the loop.",
    },
    {
      icon: "shield-check",
      title: "Safe Withdrawals",
      description:
        "Only you can move your money. No shady stuff. Just link your bank and go.",
    },
    {
      icon: "encryption",
      title: "Encrypted Data",
      description:
        "Your info stays yours. Fully encrypted. Zero funny business.",
    },
  ];
  useGSAP(() => {
    gsap.from(".floating-lock", {
      y: 60,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      duration: 2,
    });
  });
  return (
    <section className="relative overflow-hidden px-5 md:px-0">
      <div className="pt-8 md:pt-20 bg-[url('/assets/images/radial-gradient-bg.png')] bg-cover bg-no-repeat bg-center rounded-[30px] md:rounded-none">
        <div className="max-w-screen-xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div className="relative">
              <div className="floating-lock flex justify-center md:block relative z-10">
                <Image
                  src="/assets/images/floating-dtunes-crypto-lock.png"
                  alt="floating lock"
                  width={600}
                  height={600}
                />
              </div>
              <div className="hidden md:block my-16 max-w-[400px] mx-auto">
                <Button href="https://dtunes.onelink.me/kjve/6ym0qags" fullWidth>
                  Get started with Dtunes
                </Button>
              </div>

              <div className="absolute -inset-y-9 -inset-x-6 bg-[url('/assets/images/radial-gradient-bg-mobile.png')] bg-cover bg-no-repeat bg-center md:hidden">
              </div>
            </div>
            <div className="max-w-[510px] mx-auto md:mx-0 md:w-2/3 mt-10">
              <h2 className="text-[30px] md:text-5xl leading-[110%] tracking-[-4%] text-[#FFFAFA] text-center md:text-left">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                  Your Crypto, <span className="hidden md:inline">Secured</span>
                </span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380] md:hidden">
                  <br />
                  Secured
                </span>
                <br className="hidden md:block" /> Absolutely!
              </h2>
              <p className="mt-5 text-[#FFFAFA] text-sm md:text-lg text-center md:text-left md:pr-5">
                On Dtunes, your money and info are locked down with smart
                security features built to keep things smooth and safe.
              </p>

              <div className="mt-8 p-[1px] md:bg-gradient-to-b rounded-t-[30px]">
                <div className="md:bg-gradient-to-b from-[#955F283D] to-[#0505053D] md:p-6 lg:px-10 lg:py-11 rounded-t-[30px] space-y-[18px] md:space-y-10">
                  {lists.map((item, index) => (
                    <div
                      key={index}
                      className="flex md:items-center gap-5 lg:gap-9 text-left bg-white px-2.5 pt-5 rounded-[18px] md:bg-transparent md:py-0 md:px-"
                    >
                      <div className="hidden md:block">
                        <Icon name={item.icon} size={26} />
                      </div>
                      <div className="md:hidden">
                        <Icon name={item.icon} size={14} />
                      </div>
                      <div className="text-[#474747] md:text-[#FFFAFA] w-full md:border-b border-[#FFFFFF5E] pb-5">
                        <h3 className="md:text-xl leading-4 lg:text-2xl lg:leading-7 pb-2 lg:pb-3.5 border-b border-[#F1F1F1] md:border-none">
                          {item.title}
                        </h3>
                        <p className="mt-2 pt-2.5 md:pt-0 lg:mt-3.5 text-xs leading-[117%] md:text-base md:leading-5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:hidden my-9 md:my-16 max-w-[400px] mx-auto">
                <Button href="https://dtunes.onelink.me/kjve/6ym0qags" fullWidth>
                  Get started with Dtunes
                </Button>
              </div>
            </div>
          </div>

          {/* <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[url(/assets/images/grid-bg.png)] z-0"
        >
        </div> */}
        </div>
      </div>
    </section>
  );
};

export default SafeAndSecure;
