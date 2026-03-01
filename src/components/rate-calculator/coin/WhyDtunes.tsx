"use client";

import React from "react";
import Image from "next/image";

export interface WhyDtunesProps {
  coin: string;
}

type BenefitCard = {
  title: string;
  description: string;
  illustration: string;
};

type WhyDtunesContent = {
  title: string;
  benefits: BenefitCard[];
};


// Illustration images mapped by illustration type
const ILLUSTRATION_IMAGES: Record<string, string> = {
  key: "https://res.cloudinary.com/dyqxhecge/image/upload/v1769614045/v2/why1_bfwjvh.png",
  shield: "https://res.cloudinary.com/dyqxhecge/image/upload/v1769614045/v2/why2_wbhkeb.png",
  wallet: "https://res.cloudinary.com/dyqxhecge/image/upload/v1769614045/v2/why3_llvfau.png",
  rocket: "https://res.cloudinary.com/dyqxhecge/image/upload/v1769614045/v2/why4_jzwb8o.png",
};

const WHY_DTUNES_CONTENT: Record<string, WhyDtunesContent> = {
  btc: {
    title: "Why Nigerians Prefer Dtunes for Selling Bitcoin",
    benefits: [
      {
        title: "ast account verification",
        description:
          "Verify your account in minutes, and Sell Crypto with confidence",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description:
          "Sell directly to Dtunes without dealing with unknown buyers.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description: "Sell your BTC and receive payment in minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your Bitcoin is confirmed, your payout is processed automatically.",
        illustration: "rocket",
      },
    ],
  },
  eth: {
    title: "Why Nigerians Prefer Dtunes for Selling Ethereum",
    benefits: [
      {
        title: "Fast account verification",
        description:
          "Verify your account in minutes, and Sell Crypto with confidence",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description:
          "Sell directly to Dtunes without dealing with unknown buyers.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description: "Sell your ETH and receive payment in minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your Ethereum is confirmed, your payout is processed automatically.",
        illustration: "rocket",
      },
    ],
  },
  usdt: {
    title: "Why Nigerians Prefer Dtunes for Selling USDT",
    benefits: [
      {
        title: "Fast account verification",
        description:
          "You can sell your USDT without completing full KYC verification.",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description:
          "Sell directly to Dtunes without dealing with unknown buyers.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description: "Sell your USDT and receive payment in minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your USDT is confirmed, your payout is processed automatically.",
        illustration: "rocket",
      },
    ],
  },
  ltc: {
    title: "Why Nigerians Prefer Dtunes for Selling LTC",
    benefits: [
      {
        title: "Fast account verification",
        description:
          "You can sell crypto on Dtunes without completing lengthy verification.",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description: "You simply send your LTC → Dtunes → receive Naira.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description:
          "Send your LTC and withdraw to your bank account within minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your LTC hits the unique wallet address, Dtunes credits you immediately.",
        illustration: "rocket",
      },
    ],
  },
  bnb: {
    title: "Why Nigerians Prefer Dtunes for Selling BNB",
    benefits: [
      {
        title: "Fast account verification",
        description:
          "Verify your account in minutes, and Sell Crypto with confidence",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description:
          "Sell directly to Dtunes without dealing with unknown buyers.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description: "Sell your BNB and receive payment in minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your BNB is confirmed, your payout is processed automatically.",
        illustration: "rocket",
      },
    ],
  },
  trx: {
    title: "Why Nigerians Prefer Dtunes for Selling TRX",
    benefits: [
      {
        title: "Fast account verification",
        description:
          "Verify your account in minutes, and Sell Crypto with confidence",
        illustration: "key",
      },
      {
        title: "No P2P, no scam risk",
        description:
          "Sell directly to Dtunes without dealing with unknown buyers.",
        illustration: "shield",
      },
      {
        title: "Fastest cash-out experience",
        description: "Sell your TRX and receive payment in minutes.",
        illustration: "wallet",
      },
      {
        title: "Secure and automated",
        description:
          "Once your TRX is confirmed, your payout is processed automatically.",
        illustration: "rocket",
      },
    ],
  },
};

const COIN_NAMES: Record<string, string> = {
  btc: "Bitcoin",
  eth: "Ethereum",
  usdt: "USDT",
  ltc: "LTC",
  bnb: "BNB",
  trx: "TRX",
};

export default function WhyDtunes({ coin }: WhyDtunesProps) {
  const key = (coin || "").toLowerCase();
  const content = WHY_DTUNES_CONTENT[key];

  if (!content) return null;

  const coinName = COIN_NAMES[key] || coin.toUpperCase();

  return (
    <section className="max-w-screen-lg mx-6 md:mx-auto px-6 py-36">
      <div>
        {/* Section Title */}
        <h2 className="text-[#1C1C1C] text-[32px] md:text-5xl font-bold text-center mb-8 md:mb-12 leading-[108%]">
          Why Nigerians Prefer{" "}
          <span className="text-[#FF6C24]">Dtunes</span> for Selling {coinName}
        </h2>

        {/* Benefits Grid */}
        <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          {content.benefits.map((benefit, index) => {
            // Match Different.tsx gradient pattern: orange for 0,3 and dark for 1,2
            const gradientAngle = index === 0 || index === 3 ? "95.08deg" : "103.55deg";
            const gradientStops = index === 0 || index === 3 
              ? "#FF6C24 35.65%, #FFD380 93.73%"
              : "#1C0F09 33.51%, #FFD380 160.32%";
            
            return (
              <div
                key={index}
                className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden"
                style={{
                  background: `linear-gradient(${gradientAngle}, ${gradientStops})`,
                }}
              >
                {/* Text Content */}
                <div className="max-w-64 relative z-20">
                  <h3 className="text-white text-2xl md:text-[32px]">
                    {benefit.title}
                  </h3>
                  <p className="text-white text-sm md:text-lg leading-5 mt-4 max-w-[200px] md:max-w-none">
                    {benefit.description}
                  </p>
                </div>

                {/* Illustration Image */}
                {ILLUSTRATION_IMAGES[benefit.illustration] && (
                  <Image
                    loading="lazy"
                    src={ILLUSTRATION_IMAGES[benefit.illustration]}
                    alt={benefit.title}
                    className="absolute bottom-0 -right-5 z-10"
                    width={index === 0 || index === 3 ? 200 : 160}
                    height={index === 0 || index === 3 ? 200 : 160}
                  />
                )}

                {/* Grid Background Overlay */}
                <div className="absolute inset-0 opacity-10">
                  <Image
                    loading="lazy"
                    src="/assets/images/grid-bg-full.png"
                    className="mix-blend-overlay"
                    fill
                    style={{ objectFit: "cover" }}
                    alt="bg"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

