"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

const RateGrid = () => {
  const params = useSearchParams();
  
  const selectedCoin = useMemo(() => {
    const coin = params.get("coin");
    return coin ? coin.toLowerCase() : null;
  }, [params]);

  // Hide this section when a coin is selected
  if (selectedCoin) {
    return null;
  }

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-[72px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14">
        <div className="">
          <Image
            src="https://res.cloudinary.com/dyqxhecge/image/upload/v1769729216/v2/Mask_group_1_tsimlq.png"
            className="h-full object-cover rounded-3xl"
            alt="image"
            width={1003}
            height={555}
          />
        </div>
        <div
          className="rounded-3xl py-14 sm:py-20 px-8 lg:px-14 relative flex flex-col justify-center"
          style={{
            background:
              "linear-gradient(103.55deg, #1C0F09 33.51%, #FFD380 160.32%)",
          }}
        >
          <h3 className="text-2xl md:text-5xl text-white leading-[110%] capitalize">
            Always in <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              your pocket
            </span>
          </h3>
          <p className="mt-4 text-[#FFFBF6] text-sm md:text-lg">
          The Dtunes rate calculator is built right into our app. Check your payout, lock in your rate, and trade instantly—whether you’re on your couch or on the move.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RateGrid;
