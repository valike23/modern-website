"use client";

import React from "react";

export interface AboutCoinProps {
  coin: string;
}

type AboutCoinContent = {
  title: string;
  description: string;
};

const ABOUT_COIN_CONTENT: Record<string, AboutCoinContent> = {
  btc: {
    title: "About Bitcoin (BTC)",
    description:
      "Bitcoin (BTC) is a cryptocurrency launched in 2010. Users are able to generate BTC through the process of mining. Bitcoin has a current supply of 19,959,862. The last known price of Bitcoin is 93,944.75150194 USD and is up 4.19 over the last 24 hours. It is currently trading on 12493 active market(s) with $65,283,761,347.19 traded over the last 24 hours. More information can be found at https://bitcoin.org",
  },
  eth: {
    title: "About Ethereum (ETH)",
    description:
      "Ethereum (ETH) is a blockchain platform that powers smart contracts and decentralized apps. It’s one of the most actively used crypto networks for payments, DeFi, and digital products.",
  },
  usdt: {
    title: "About Tether USDT",
    description:
      "Tether USDT (USDT) is a cryptocurrency and operates on the Ethereum platform. Tether USDT has a current supply of 188,859,713,279.69499724 with 185,720,807,124.90284665 in circulation. The last known price of Tether USDT is 1.00007952 USD and is up -0.00 over the last 24 hours. It is currently trading on 161413 active market(s) with $102,431,590,039.14 traded over the last 24 hours. More information can be found at https://tether.to.",
  },
  ltc: {
    title: "About Litecoin (LTC)",
    description:
      "Litecoin (LTC) is a decentralized cryptocurrency created in 2011 by Charlie Lee. It was designed to offer faster and cheaper transactions compared to Litecoin. LTC has a circulating supply of 74 million+ coins and is actively traded across global exchanges.Litecoin is known for its speed, low fees, and strong market liquidity.More information can be found at https://litecoin.org",
  },
  bnb: {
    title: "About BNB (BNB)",
    description:
      "BNB is the native cryptocurrency of the BNB Chain ecosystem. It’s used for paying network fees and is widely traded due to its utility across crypto products and services.",
  },
  trx: {
    title: "About Tron (TRX)",
    description:
      "Tron (TRX) is a decentralized blockchain platform that enables the creation and distribution of digital content. It was founded in 2017 by Justin Sun and is known for its fast transactions and low fees. TRX has a circulating supply of 93,944,751,501.94997240 with 89,659,862,351.94997240 in circulation. The last known price of Tron is 0.064036 USD and is up 0.00 over the last 24 hours. It is currently trading on 2549 active market(s) with $6,016,150.24 traded over the last 24 hours. More information can be found at https://tron.network",
  },
};

export default function AboutCoin({ coin }: AboutCoinProps) {
  const key = (coin || "").toLowerCase();
  const content = ABOUT_COIN_CONTENT[key];

  if (!content) return null;

  return (
    <section className="max-w-screen-xl mx-auto px-6 mt-5 md:mt-15 mb-25">
      <div className="rounded-[24px] bg-[#FFF6EC] px-6 py-8 md:px-10 md:py-10">
        <h2 className="text-[#1C1C1C] text-[18px] md:text-3xl font-bold leading-[108%]">
          {content.title}
        </h2>
        <p
          className="mt-3 text-[#6B6B6B] leading-relaxed md:text-base text-sm w-full"
          style={{ textAlign: "justify", textJustify: "inter-word" }}
        >
          {content.description}
        </p>
      </div>
    </section>
  );
}


