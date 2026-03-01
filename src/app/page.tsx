import Benefits from "@/components/sections/home/Benefits";
import Faqs from "@/components/sections/home/Faqs";
import GettingStarted from "@/components/sections/home/GettingStarted";
import Hero from "@/components/sections/home/Hero";
import MakeTrade from "@/components/sections/home/MakeTrade";
import OneApp from "@/components/sections/home/OneApp";
import Press from "@/components/sections/home/Press";
import RateCalculator from "@/components/sections/home/RateCalculator";
import Review from "@/components/sections/home/Review";
import UltimateExchange from "@/components/sections/home/UltimateExchange";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Crypto for Cash: Best Crypto-to-Cash App in Nigeria - Dtunes",
  description:
    "Convert crypto to cash instantly in Nigeria with the best rates. Secure, fast, and trusted by thousands. Start exchanging today.",
  openGraph: {
    title: "Sell Crypto for Cash: Best Crypto-to-Cash App in Nigeria - Dtunes",
    description:
      "Convert crypto to cash instantly in Nigeria with the best rates. Secure, fast, and trusted by thousands. Start exchanging today.",
    url: "https://dtunes.ng",
    siteName: "Dtunes",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Crypto for Cash: Best Crypto-to-Cash App in Nigeria - Dtunes",
    description:
      "Convert crypto to cash instantly in Nigeria with the best rates. Secure, fast, and trusted by thousands. Start exchanging today.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Press />
      <OneApp />
      <Benefits />
      <Review />
      <RateCalculator />
      <GettingStarted />
      <Faqs />
      <UltimateExchange />
      <MakeTrade />
    </main>
  );
}
