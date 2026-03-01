import Hero from "../../components/sections/rate-calculator/Hero";
import RateEstimation from "../../components/sections/rate-calculator/RateEstimation";
import RateFooter from "../../components/sections/rate-calculator/RateFooter";
import RateGrid from "../../components/sections/rate-calculator/RateGrid";
import NewsletterSection from "../../components/sections/rate-calculator/NewsletterSection";
import { Suspense } from "react";

import { Metadata } from "next";
import RateEstimationGrid from "@/components/sections/rate-calculator/RateEstimationGrid";
import CoinSections from "@/components/rate-calculator/coin/CoinSections";

// ⭐ Static metadata only — no searchParams
export const metadata: Metadata = {
  title:
    "Crypto to Naira Price Today | Live crypto to NGN Exchange Rate Calculator - Dtunes",
  description:
    "Check the latest crypto to Naira price on Dtunes. Get real-time exchange rates, market trends, and instant conversion updates. Trade crypto seamlessly in Nigeria.",
  openGraph: {
    title:
      "Crypto to Naira Price Today | Live crypto to NGN Exchange Rate Calculator - Dtunes",
    description:
      "Check the latest crypto to Naira price on Dtunes. Get real-time exchange rates, market trends, and instant conversion updates. Trade crypto seamlessly in Nigeria.",
    url: "https://dtunes.ng/rate-calculator",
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
    title:
      "Crypto to Naira Price Today | Live crypto to NGN Exchange Rate Calculator - Dtunes",
    description:
      "Check the latest crypto to Naira price on Dtunes. Get real-time exchange rates, market trends, and instant conversion updates. Trade crypto seamlessly in Nigeria.",
  },
  alternates: {
    canonical: "/rate-calculator",
  },
  other: {
    "google-site-verification":
      "FSVrcdvEnuy7OVthyGauGzZA4k-ww2yRVGjLVFEw_E4",
  },
};

// ⭐ The component no longer uses searchParams on server
export default function RateCalculator() {
  return (
    <main>
      <Suspense>
        <Hero />
      </Suspense>

      <Suspense>
        <CoinSections />
      </Suspense>
    
      <Suspense>
        <RateEstimationGrid />
      </Suspense>

      {/* 
        RateEstimation internally can read searchParams client-side
        using useSearchParams() safely
      */}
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
