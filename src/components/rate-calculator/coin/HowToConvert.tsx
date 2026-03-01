"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import HowToCrypto from "@/components/widgets/HowToCrypto";

export interface HowToConvertProps {
  coin: string;
}

type Step = {
  title: string;
  description?: string;
};

type HowToConvertContent = {
  title: string;
  steps: Step[];
};

const COIN_SYMBOLS: Record<string, string> = {
  btc: "BTC",
  eth: "ETH",
  usdt: "USDT",
  ltc: "LTC",
  bnb: "BNB",
  trx: "TRX",
};

const HOW_TO_CONVERT_CONTENT: Record<string, HowToConvertContent> = {
  btc: {
    title: "How to Convert Bitcoin to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose Bitcoin (BTC) and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your BTC", description:
        "Dtunes generates a unique BTC wallet address for your transaction if you dont have your Bitcoin deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send BTC AFTER clicking Sell." },
     
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your BTC, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
  eth: {
    title: "How to Convert Ethereum to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose Ethereum (ETH) and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your ETH", description:
         "Dtunes generates a unique ETH wallet address for your transaction if you dont have your Ethereum deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send ETH AFTER clicking Sell." },
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your ETH, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
  usdt: {
    title: "How to Convert USDT to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose USDT and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your USDT" ,description:
        "Dtunes generates a unique USDT wallet address for your transaction if you dont have your USDT deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send USDT AFTER clicking Sell." },
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your USDT, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
  ltc: {
    title: "How to Convert Litecoin to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose Litecoin (LTC) and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your LTC" ,description:
        "Dtunes generates a unique LTC wallet address for your transaction if you dont have your Litecoin deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send LTC AFTER clicking Sell." },
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your LTC, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
  bnb: {
    title: "How to Convert BNB to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose BNB and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your BNB", description:
        "Dtunes generates a unique BNB wallet address for your transaction if you dont have your BNB deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send BNB AFTER clicking Sell." },
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your BNB, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
  trx: {
    title: "How to Convert TRX to Naira to Dtunes",
    steps: [
      {
        title: "Click \"Sell Crypto\"",
        description:
          "Choose TRX and enter the amount you want to sell. Dtunes will show exactly how much Naira you'll get.",
      },
      { title: "Click 'Sell' and Send Your TRX", description:
        "Dtunes generates a unique TRX wallet address for your transaction if you dont have your TRX deposited yet. You can send the coin from Binance, Bybit, Coinbase, or any external wallet. No pre-deposit required. You only send TRX AFTER clicking Sell." },
      {
        title: "Get Credited & Withdraw to Bank",
        description:
          "As soon as Dtunes detects your TRX, your Naira balance is updated. Withdraw instantly to any Nigerian bank.",
      },
    ],
  },
};

const COIN_NAMES: Record<string, string> = {
  btc: "Bitcoin",
  eth: "Ethereum",
  usdt: "USDT",
  ltc: "Litecoin",
  bnb: "BNB",
  trx: "TRX",
};

// Phone images mapped by step index
const STEP_IMAGES = [
  "https://res.cloudinary.com/dyqxhecge/image/upload/v1769710782/v2/phone_2_sbaxe9.png",
  "https://res.cloudinary.com/dyqxhecge/image/upload/v1769729882/v2/image_332_d67fql.png",
  "https://res.cloudinary.com/dyqxhecge/image/upload/v1769729882/v2/image_333_jr6i4v.png",
];

export default function HowToConvert({ coin }: HowToConvertProps) {
  const key = (coin || "").toLowerCase();
  const content = HOW_TO_CONVERT_CONTENT[key];
  const coinName = COIN_NAMES[key] || coin.toUpperCase();

  // Convert steps to format expected by HowToCrypto widget
  const steps = content?.steps.map((step, index) => ({
    title: step.title,
    description: step.description || "",
    image: STEP_IMAGES[index] || STEP_IMAGES[0],
  })) || [];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (steps.length === 0) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        return prev === steps.length - 1 ? 0 : prev + 1;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [steps.length]);

  if (!content) return null;

  return (
    <section className="bg-gradient-to-r from-[#FFFCFB] to-[#FFFEFB00] relative">
      <div className="max-w-screen-xl mx-auto px-6 pt-9 md:pt-24 relative z-10 flex">
        <div className="w-full">
          <h2 className="text-[32px] leading-[108%] text-center md:text-left md:text-5xl text-[#242424] max-w-[288px] mx-auto md:max-w-none capitalize">
            How to Convert {coinName} to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Naira to Dtunes
            </span>
          </h2>

          <div className="space-y-5 py-12">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <HowToCrypto
                  step={step}
                  index={index}
                  isActive={activeIndex === index}
                  onClick={setActiveIndex}
                />
                <div className="mt-4 md:hidden">
                  <div
                    className={`grid ${
                      activeIndex === index
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    } transition-all duration-300 ease-in-out`}
                  >
                    <Image
                      className="h-full w-full max-w-80 mx-auto overflow-hidden"
                      src={step.image}
                      alt={step.title}
                      height={700}
                      width={350}
                    />
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-16 w-full hidden md:block">
          <Image
            className="h-full w-2/3 ml-auto"
            src={steps[activeIndex].image}
            alt={steps[activeIndex].title}
            height={700}
            width={350}
          />
        </div>
      </div>
      <div
        className="absolute inset-0 h-full bg-cover bg-center"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dyqxhecge/image/upload/v1769760350/v2/Component_93_tyijlc.png')",
        }}
      ></div>
    </section>
  );
}

