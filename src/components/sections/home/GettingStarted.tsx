"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const GettingStarted = () => {
  const images = [
    "https://res.cloudinary.com/dyqxhecge/image/upload/v1746634994/website/getting%20started/create_an_acct_uzzfuf.gif",
    "https://res.cloudinary.com/dyqxhecge/image/upload/v1746635088/website/getting%20started/chose_your_asset_xvckxr.gif",
    "https://res.cloudinary.com/dyqxhecge/image/upload/v1746635399/website/getting%20started/complete_your_trade_qintyi.gif",
  ];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const sizeInterval = setInterval(() => {
      setActiveImageIndex((prev) => {
        return prev === 2 ? 0 : prev + 1;
      });
    }, 13000);

    return () => {
      clearInterval(sizeInterval);
    };
  }, []);

  return (
    <section className="pt-28 pb-8 md:py-48">
      <h2 className="text-[32px] leading-[104%] md:text-5xl text-center text-[#242424] max-w-[300px] mx-auto md:max-w-none capitalize">
        Getting started is as{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
          easy as ABC
        </span>
      </h2>

      <div className="mt-14 flex flex-col-reverse md:flex-row justify-between gap-4 md:gap-10 max-w-screen-xl ml-auto 2xl:mx-auto">
        <div className="md:w-2/5 min-h-[520px] bg-cover bg-center" style={{ backgroundImage: `url(${images[activeImageIndex]})` }}>
        </div>
        <div
          className="min-h-[520px] md:w-3/5 px-4 pb-2 md:pb-0 py-24 rounded-tl-[30px] 2xl:rounded-tr-[30px] bg-cover bg-center"
          style={{
            backgroundImage: `url(/assets/images/get-started-bg.png), ${
              activeImageIndex === 0
                ? "linear-gradient(to bottom, #FFEAE6, #FFFFFF)"
                : activeImageIndex === 1
                ? "linear-gradient(to bottom, #F5FFF2, #FFFFFF)"
                : "linear-gradient(to bottom, #E9FCFE, #FFFFFF)"
            }`,
          }}
        >
          <div className="flex flex-col items-center">
            <div className="overflow-hidden cursor-pointer" onClick={() => setActiveImageIndex(0)}>
              <Image
                src="/assets/images/create-an-account.png"
                className={`transition-all duration-200 relative ${
                  activeImageIndex === 0
                    ? "opacity-100 z-20"
                    : "opacity-40 -mb-5"
                }`}
                alt="create account"
                width={activeImageIndex === 0 ? 465 : 337}
                height={1}
              />
            </div>
            <div className="cursor-pointer" onClick={() => setActiveImageIndex(1)}>
              <Image
                className={`transition-all duration-200 relative ${
                  activeImageIndex === 1 ? "opacity-100 z-20" : "opacity-40"
                } ${activeImageIndex === 0 ? "-mt-5" : ""} ${
                  activeImageIndex === 2 ? "-mb-5" : ""
                }`}
                src="/assets/images/choose-your-asset.png"
                alt="choose asset"
                width={activeImageIndex === 1 ? 465 : 393}
                height={1}
              />
            </div>
            <div className="overflow-hidden cursor-pointer" onClick={() => setActiveImageIndex(2)}>
              <Image
                src="/assets/images/complete-your-trade.png"
                className={`transition-all duration-200 relative ${
                  activeImageIndex === 2
                    ? "opacity-100 z-20"
                    : "opacity-40 -mt-5"
                }`}
                alt="complete trade"
                width={
                  activeImageIndex === 0
                    ? 337
                    : activeImageIndex === 1
                    ? 393
                    : 465
                }
                height={1}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GettingStarted;
