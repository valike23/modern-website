"use client";

import Button from "@/components/global/Button";
import Faq from "@/components/widgets/Faq";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

type FAQItem = { question: string; answer: string };

const coinFaqMap: Record<string, FAQItem[]> = {
  btc: [
    { 
      question: "Do I need full KYC to sell BTC on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell Bitcoin without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending BTC."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send Bitcoin from any wallet?",
      answer: "Yes, you can send Bitcoin from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit BTC before selling?",
      answer: "No. You only send BTC after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
  usdt: [
    { 
      question: "Do I need full KYC to sell USDT on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell USDT without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending USDT."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send USDT from any wallet?",
      answer: "Yes, you can send USDT from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit USDT before selling?",
      answer: "No. You only send USDT after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
  eth: [
    { 
      question: "Do I need full KYC to sell ETH on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell Ethereum without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending ETH."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send Ethereum from any wallet?",
      answer: "Yes, you can send Ethereum from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit ETH before selling?",
      answer: "No. You only send ETH after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
  ltc: [
    { 
      question: "Do I need full KYC to sell LTC on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell Litecoin without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending LTC."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send Litecoin from any wallet?",
      answer: "Yes, you can send Litecoin from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit LTC before selling?",
      answer: "No. You only send LTC after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
  bnb: [
    { 
      question: "Do I need full KYC to sell BNB on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell BNB without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending BNB."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send BNB from any wallet?",
      answer: "Yes, you can send BNB from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit BNB before selling?",
      answer: "No. You only send BNB after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
  trx: [
    { 
      question: "Do I need full KYC to sell TRX on Dtunes?",
      answer: "No. Dtunes allows reduced-KYC selling. You can sell TRX without completing full verification."
    },
    { 
      question: "How long does it take to receive money?",
      answer: "Most users receive their Naira in minutes after sending TRX."
    },
    { 
      question: "Is Dtunes safer than P2P?",
      answer: "Yes. Dtunes is non-P2P, meaning no chats, no disputes, no scammers, no frozen accounts."
    },
    { 
      question: "Can I send TRX from any wallet?",
      answer: "Yes, you can send TRX from Binance, Trust Wallet, Bybit, Coinbase, OKX, etc."
    },
    { 
      question: "What fees does Dtunes charge?",
      answer: "Rates are included in your final payout. No hidden charges."
    },
    { 
      question: "Do I need to deposit TRX before selling?",
      answer: "No. You only send TRX after clicking \"Sell Crypto.\" and you can get started"
    },
  ],
};

export default function CoinFAQ({ coin }: { coin: string }) {
  const faqs = useMemo(() => {
    return coin ? coinFaqMap[coin.toLowerCase()] ?? [] : [];
  }, [coin]);

  if (faqs.length === 0) return null;

  return (
    <section className="pt-24 pb-9 bg-white overflow-hidden md:px-6">
      <div className="max-w-screen-xl mx-auto py-20 relative bg-[#FBFBFB] md:rounded-[66px]">
        <div className="max-w-[976px] mx-auto px-6">
          <h2 className="text-[32px] md:text-5xl leading-[108%] text-[#242424] relative z-10 capitalize">
            Frequently
            <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              <span className="text-[#242424]">asked</span> questions
            </p>
          </h2>
          <div className="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative z-50 items-stretch">
            {faqs.map((f, index) => (
              <div key={index} className="h-full min-h-[80px]">
                <Faq
                  question={f.question}
                  answer={f.answer}
                />
              </div>
            ))}
          </div>
         
        </div>
        <div className="absolute top-8 -right-6 md:top-12 md:right-40 h-36 w-36 md:h-64 md:w-64">
          <Image
            src="/assets/images/faq-icon.png"
            alt="faq-icon"
            width={390}
            height={390}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF] to-[#FBFAF700]"></div>
        </div>
      </div>
    </section>
  );
}
