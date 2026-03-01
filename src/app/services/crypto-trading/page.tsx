import BuiltForYou from "@/components/sections/crypto/BuiltForYou";
import CryptoBenefits from "@/components/sections/crypto/CryptoBenefits";
import Hero from "@/components/sections/crypto/Hero";
import HowToSell from "@/components/sections/crypto/HowToSell";
import SecuredCrypto from "@/components/sections/crypto/SecuredCrypto";
import CryptoFooter from "@/components/sections/crypto/CryptoFooter";
import Faqs from "@/components/sections/home/Faqs";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Site To Sell Crypto for cash in Nigeria | Exchange Crypto for Naira",
  description:
    "Exchange Bitcoin, USDT, and Ethereum for Naira instantly. You can sell BTC and receive payment to any bank account in Nigeria.",
  keywords: [
    "Sell crypto in Nigeria",
    "Sell Bitcoin in Nigeria",
    "Crypto to naira",
    "Convert crypto to cash",
  ],
  openGraph: {
    title: "Best Site To Sell Crypto for cash in Nigeria | Exchange Crypto for Naira",
    description:
      "Exchange Bitcoin, USDT, and Ethereum for Naira instantly. You can sell BTC and receive payment to any bank account in Nigeria.",
    url: "https://dtunes.ng/services/crypto-trading",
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
    title: "Best Site To Sell Crypto for cash in Nigeria | Exchange Crypto for Naira",
    description:
      "Exchange Bitcoin, USDT, and Ethereum for Naira instantly. You can sell BTC and receive payment to any bank account in Nigeria.",
  },
  alternates: {
    canonical: "/services/crypto-trading",
  },
  other: {
    "google-site-verification": "FSVrcdvEnuy7OVthyGauGzZA4k-ww2yRVGjLVFEw_E4",
  },
};

export default function Crypto() {
  return (
    <main>
      <Hero />
      <BuiltForYou />
      <CryptoBenefits />
      <SecuredCrypto />
      <HowToSell />
      <Faqs />
      <CryptoFooter />
    </main>
  );
}
