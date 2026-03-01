"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import AboutCoin from "./AboutCoin";
import CoinPriceGraph from "./CoinPriceGraph";
import WhyDtunes from "./WhyDtunes";
import HowToConvert from "./HowToConvert";
import CoinPriceHistory from "./CoinPriceHistory";
import CoinConversionTable from "./CoinConversionTable";
import CoinFAQ from "./CoinFAQ";
import NewsletterSection from "@/components/sections/rate-calculator/NewsletterSection";

/**
 * Client-only wrapper that reads URL params and renders coin-specific sections.
 * This keeps Hero fully untouched while still responding to the selected coin.
 */
export default function CoinSections() {
  const params = useSearchParams();

  const { tab, coin } = useMemo(() => {
    const t = (params.get("tab") || "crypto").toLowerCase();
    const c = (params.get("coin") || "").toLowerCase();
    return { tab: t, coin: c };
  }, [params]);

  // Only show coin sections for crypto flow
  if (tab !== "crypto") return null;

  return (
    <>
      <AboutCoin coin={coin} />
      <CoinPriceGraph coin={coin} />
      <WhyDtunes coin={coin} />
      <HowToConvert coin={coin} />
      {/* {coin && <CoinPriceHistory coin={coin} />} */}
      {/* {coin && <CoinConversionTable coin={coin} />} */}
      {/* <Suspense>
        <NewsletterSection />
      </Suspense> */}
      {coin && <CoinFAQ coin={coin} />}
    </>
  );
}


