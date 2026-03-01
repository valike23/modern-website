import Hero from "../../../components/sections/rate-calculator/Hero";
import RateEstimation from "../../../components/sections/rate-calculator/RateEstimation";
import RateFooter from "../../../components/sections/rate-calculator/RateFooter";
import RateGrid from "../../../components/sections/rate-calculator/RateGrid";
import NewsletterSection from "../../../components/sections/rate-calculator/NewsletterSection";
import { Suspense } from "react";
import { Metadata } from "next";
import RateEstimationGrid from "@/components/sections/rate-calculator/RateEstimationGrid";
import CoinSections from "@/components/rate-calculator/coin/CoinSections";
import CoinParamSync from "./CoinParamSync";

type Props = {
  params: { coin: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const coin = params.coin.toLowerCase();

  const metadataMap: Record<string, { title: string; description: string }> = {
    bitcoin: {
      title:
        "Bitcoin to Naira Price Today | Live BTC to NGN Exchange Rate Calculator - Dtunes",
      description:
        "Check the latest Bitcoin to Naira price on Dtunes. Get real-time BTC to NGN exchange rates, market trends, and instant conversion updates.",
    },
    btc: {
      title:
        "Bitcoin to Naira Price Today | Live BTC to NGN Exchange Rate Calculator - Dtunes",
      description:
        "Check the latest Bitcoin to Naira price on Dtunes. Get real-time BTC to NGN exchange rates, market trends, and instant conversion updates.",
    },
    usdt: {
      title:
        "USDT to Naira Price Today | Live USDT to NGN Exchange Rate Calculator - Dtunes",
      description:
        "Check the latest USDT-to-Naira price on Dtunes. Get real-time USDT-to-NGN exchange rates, market trends, and instant conversion updates.",
    },
    ethereum: {
      title:
        "Ethereum to Naira Price Today | Live Ethereum to NGN Exchange Rate Calculator - Dtunes",
      description:
        "Check the latest Ethereum to Naira price on Dtunes. Get real-time Ethereum-to-NGN exchange rates, market trends, and instant conversion updates.",
    },
    eth: {
      title:
        "Ethereum to Naira Price Today | Live Ethereum to NGN Exchange Rate Calculator - Dtunes",
      description:
        "Check the latest Ethereum to Naira price on Dtunes. Get real-time Ethereum-to-NGN exchange rates, market trends, and instant conversion updates.",
    },
  };

  const coinMetadata = metadataMap[coin] || {
    title: "Crypto to Naira Price Today | Dtunes",
    description:
      "Check live crypto to Naira rates instantly with Dtunes rate calculator.",
  };

  return {
    title: coinMetadata.title,
    description: coinMetadata.description,
    openGraph: {
      title: coinMetadata.title,
      description: coinMetadata.description,
      url: `https://dtunes.ng/rate-calculator/${coin}`,
      siteName: "Dtunes",
      images: [
        {
          url: "https://dtunes.ng/blog/wp-content/uploads/2025/05/Dtunes-2.0.png",
        },
      ],
      locale: "en_NG",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: coinMetadata.title,
      description: coinMetadata.description,
    },
    alternates: {
      canonical: `/rate-calculator/${coin}`,
    },
  };
}

export default function CoinRateCalculator({ params }: Props) {
  const coin = params.coin.toLowerCase();

  return (
    <main>
      <Suspense>
        <CoinParamSync coin={coin} />
      </Suspense>
      <Suspense>
        <Hero />
      </Suspense>

      <Suspense>
        <CoinSections />
      </Suspense>

      <Suspense>
        <RateEstimationGrid />
      </Suspense>

      <Suspense>
        <RateEstimation />
      </Suspense>

      <Suspense>
        <RateGrid />
      </Suspense>

      <Suspense>
        <RateFooter />
      </Suspense>
    </main>
  );
}
