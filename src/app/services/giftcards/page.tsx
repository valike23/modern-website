import HowToSell from "@/components/sections/giftcard/HowToSell";
import SafeAndSecure from "@/components/sections/giftcard/SafeAndSecure";
import Hero from "@/components/sections/giftcard/Hero";
import LightningFastPayments from "@/components/sections/giftcard/LightningFastPayments";
import Trading from "@/components/sections/giftcard/Trading";
import Faqs from "@/components/sections/home/Faqs";
import GiftcardFooter from "@/components/sections/giftcard/GiftcardFooter";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gift Card to Naira:Sell & Trade Gift Cards In Nigeria - Dtunes",
  description:
    "Sell and trade your Gift Cards to Naira and do more on Dtunes wallet. Enjoy fast and secure transactions that come with big rewards!",
  keywords: [
    "Sell Gift cards in Nigeria",
    "Gift card to naira",
    "Trade Crypto",
    "Best rates",
  ],
  openGraph: {
    title: "Gift Card to Naira:Sell & Trade Gift Cards In Nigeria - Dtunes",
    description:
      "Sell and trade your Gift Cards to Naira and do more on Dtunes wallet. Enjoy fast and secure transactions that come with big rewards!",
    url: "https://dtunes.ng/services/giftcards",
    siteName: "Dtunes",
    images: [
      {
        url: "https://dtunes.ng/blog/wp-content/uploads/2025/05/Dtunes-2.0.png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  other: {
    "google-site-verification": "FSVrcdvEnuy7OVthyGauGzZA4k-ww2yRVGjLVFEw_E4",
  },
};

export default function GiftCard() {
  return (
    <main>
      <Hero />
      <Trading />
      <LightningFastPayments />
      <SafeAndSecure />
      <HowToSell />
      <Faqs />
      <GiftcardFooter />
    </main>
  );
}
