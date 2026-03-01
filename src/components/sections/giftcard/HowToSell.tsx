"use client";

import Button from "@/components/global/Button";
import HowToCrypto from "@/components/widgets/HowToCrypto";
import Image from "next/image";
import { useEffect, useState } from "react";

const HowToSell = () => {
  const steps = [
    {
      title: "Download the app",
      description:
        "Visit your Play Store or App Store to download the app for Android or iOS.",
      image: "/assets/images/download-the-app.svg",
    },
    {
      title: "Create an account",
      description: "Sign up quicky and securely—no hassle, no delays.",
      image: "/assets/images/create-an-account.svg",
    },
    {
      title: "Set up your profile",
      description:
        "Log in, set your transaction PIN, add your bank details, and enable biometrics for secure withdrawals.",
      image: "/assets/images/set-up-profile.svg",
    },
   // {
   //   title: "Start your trade",
   //   description:
   //     "Select “Sell Giftcards” on the home screen, choose your preferred giftcard, enter the required details, and view the payout at real-time market rates.",
   //   image: "/assets/images/start-giftcard-trade.svg",
   // },
   // {
   //   title: "Confirm your trade",
   //   description: "Confirm and submit your trade, and watch the magic happen.",
   //   image: "/assets/images/confirm-giftcard-trade.svg",
   // },
    {
      title: "Withdraw Your Cash",
      description:
        "Transfer your cash to your Nigerian bank account in under 2 minutes.",
      image: "/assets/images/withdraw-cash.svg",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        return prev === 5 ? 0 : prev + 1;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="bg-gradient-to-r from-[#FFFCFB] to-[#FFFEFB00] relative mt-16">
      <div className="max-w-screen-xl mx-auto px-6 pt-9 md:pt-24 relative z-10 flex">
        <div className="w-full">
          <h2 className="text-[32px] leading-[110%] text-center md:text-left md:text-[64px] md:leading-[53px] text-[#242424] max-w-[278px] mx-auto md:max-w-none capitalize">
            How to Sell Gift cards on{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Dtunes
            </span>
          </h2>

          <div className="space-y-5 py-12">
            {steps.map((step, index) => (
              <>
                <HowToCrypto
                  key={index}
                  step={step}
                  index={index}
                  isActive={activeIndex === index}
                  onClick={setActiveIndex}
                />
                <div className="mt-4 md:hidden">
                  <div
                    className={`grid ${
                      activeIndex === index
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    } transition-all duration-300 ease-in-out`}
                  >
                    <Image
                      className="h-full w-full max-w-80 mx-auto overflow-hidden"
                      src={step.image}
                      alt="download"
                      height={100}
                      width={100}
                    />
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>

        <div className="mt-16 w-full hidden md:block">
          <Image
            className="h-full w-2/3 ml-auto"
            src={steps[activeIndex].image}
            alt="download"
            height={100}
            width={100}
          />
        </div>
      </div>
      <div
        className="absolute inset-0 h-1/2 bg-cover bg-center"
        style={{
          backgroundImage: "url(/assets/images/how-to-sell-bg.png)",
        }}
      ></div>
    </section>
  );
};

export default HowToSell;
