"use client";

import Button from "@/components/global/Button";
import useAppStoreRedirect from "@/hooks/useAppStoreRedirect";
import React, { useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// Coin display name mapping
const COIN_NAMES: Record<string, string> = {
  btc: "Bitcoin",
  eth: "Ethereum",
  usdt: "USDT",
  trx: "TRX",
};

const RateFooter = () => {
  const params = useSearchParams();
  const router = useRouter();
  const handleAppStoreRedirect = useAppStoreRedirect();
  
  const selectedCoin = useMemo(() => {
    const coin = params.get("coin");
    return coin ? coin.toLowerCase() : null;
  }, [params]);

  const coinName = selectedCoin ? COIN_NAMES[selectedCoin] || selectedCoin : null;

  // Default state (no coin selected)
  const defaultHeadline = (
    <>
      Know your payout, <br />
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFC272]">
        Lock it in.
      </span>
    </>
  );

  // Coin-selected state
  const coinHeadline = coinName ? (
    <>
      Ready to <br />
      Convert {coinName} to <br />
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFC272]">
        Naira Instantly?
      </span>
    </>
  ) : null;

  const headline = coinHeadline || defaultHeadline;
  const buttonText = coinName ? `Sell ${coinName} Now` : "Get started";
  const buttonHref = coinName
    ? `/rate-calculator?tab=crypto&coin=${selectedCoin}&amount=100`
    : "https://dtunes.onelink.me/kjve/6ym0qags";

  const handleCoinButtonClick = () => {
    if (coinName && selectedCoin) {
      router.push(buttonHref);
    }
  };

  return (
    <section className="min-h-[80vh] md:min-h-screen bg-[url('https://res.cloudinary.com/dyqxhecge/image/upload/v1769679745/v2/card_wtcc1o.png')] bg-cover bg-no-repeat bg-[40%] md:bg-center rounded-t-[40px] flex items-start h-full pt-24 md:pt-32 pb-24 relative top-11 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 w-full flex flex-col mt-0 md:items-end relative z-10">
        <h2 className="md:text-right text-[20px] md:text-[64px] leading-[100%] max-w-[250px] md:max-w-[350px] text-white capitalize">
          {headline}
        </h2>

        <div className="mt-6">
          {coinName ? (
            <Button variant="primary" onClick={handleCoinButtonClick}>
              {buttonText}
            </Button>
          ) : (
            <Button onClick={handleAppStoreRedirect}>{buttonText}</Button>
          )}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2/3 md:h-1/3 bg-gradient-to-b from-[#00000000] to-[#000000]"></div>
      <div className="absolute h-full w-1/2 bottom-0 right-0 bg-gradient-to-r from-[#00000000] to-[#000000]/60"></div>
    </section>
  );
};

export default RateFooter;
