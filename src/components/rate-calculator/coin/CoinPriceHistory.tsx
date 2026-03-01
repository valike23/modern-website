"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export interface CoinPriceHistoryProps {
  coin: string;
}

type PriceHistoryEntry = {
  timeframe: string;
  price: string;
  change: string;
  fluctuation: string;
};

const COIN_SYMBOLS: Record<string, string> = {
  btc: "BTC",
  eth: "ETH",
  usdt: "USDT",
  ltc: "LTC",
  bnb: "BNB",
  trx: "TRX",
};

const COINGECKO_IDS: Record<string, string> = {
  btc: "bitcoin",
  eth: "ethereum",
  usdt: "tether",
  ltc: "litecoin",
  bnb: "binancecoin",
  trx: "tron",
};

// Fallback data in case API fails
const FALLBACK_DATA: Record<string, PriceHistoryEntry[]> = {
  btc: [
    { timeframe: "Today", price: "₦4,285,500", change: "+2.4%", fluctuation: "Low" },
    { timeframe: "7 Days", price: "₦4,195,000", change: "+5.1%", fluctuation: "Moderate" },
    { timeframe: "30 Days", price: "₦4,425,000", change: "-3.7%", fluctuation: "High" },
    { timeframe: "60 Days", price: "₦4,725,000", change: "-5.1%", fluctuation: "Medium" },
    { timeframe: "90 Days", price: "₦4,545,000", change: "-1.9%", fluctuation: "Low" },
    { timeframe: "1 Year", price: "₦5,040,000", change: "-7.2%", fluctuation: "Medium" },
  ],
  eth: [
    { timeframe: "Today", price: "₦165,250", change: "+1.8%", fluctuation: "Low" },
    { timeframe: "7 Days", price: "₦158,500", change: "+3.9%", fluctuation: "Moderate" },
    { timeframe: "30 Days", price: "₦172,000", change: "-2.5%", fluctuation: "High" },
    { timeframe: "60 Days", price: "₦185,500", change: "-4.2%", fluctuation: "Medium" },
    { timeframe: "90 Days", price: "₦178,250", change: "-1.5%", fluctuation: "Low" },
    { timeframe: "1 Year", price: "₦195,000", change: "-6.1%", fluctuation: "Medium" },
  ],
  usdt: [
    { timeframe: "Today", price: "₦1,485", change: "+0.1%", fluctuation: "Very Low" },
    { timeframe: "7 Days", price: "₦1,482", change: "+0.3%", fluctuation: "Very Low" },
    { timeframe: "30 Days", price: "₦1,490", change: "-0.2%", fluctuation: "Low" },
    { timeframe: "60 Days", price: "₦1,495", change: "-0.4%", fluctuation: "Low" },
    { timeframe: "90 Days", price: "₦1,488", change: "+0.1%", fluctuation: "Very Low" },
    { timeframe: "1 Year", price: "₦1,505", change: "-0.8%", fluctuation: "Low" },
  ],
  ltc: [
    { timeframe: "Today", price: "₦28,750", change: "+3.2%", fluctuation: "Low" },
    { timeframe: "7 Days", price: "₦27,800", change: "+4.8%", fluctuation: "Moderate" },
    { timeframe: "30 Days", price: "₦29,500", change: "-2.1%", fluctuation: "Medium" },
    { timeframe: "60 Days", price: "₦31,200", change: "-3.8%", fluctuation: "Medium" },
    { timeframe: "90 Days", price: "₦30,100", change: "-1.2%", fluctuation: "Low" },
    { timeframe: "1 Year", price: "₦33,500", change: "-5.5%", fluctuation: "Medium" },
  ],
  bnb: [
    { timeframe: "Today", price: "₦94,200", change: "+2.1%", fluctuation: "Low" },
    { timeframe: "7 Days", price: "₦90,500", change: "+4.2%", fluctuation: "Moderate" },
    { timeframe: "30 Days", price: "₦98,000", change: "-2.8%", fluctuation: "High" },
    { timeframe: "60 Days", price: "₦105,500", change: "-4.5%", fluctuation: "Medium" },
    { timeframe: "90 Days", price: "₦101,250", change: "-1.8%", fluctuation: "Low" },
    { timeframe: "1 Year", price: "₦112,500", change: "-6.8%", fluctuation: "Medium" },
  ],
  trx: [
    { timeframe: "Today", price: "₦185", change: "+2.4%", fluctuation: "Low" },
    { timeframe: "7 Days", price: "₦176", change: "+5.1%", fluctuation: "Moderate" },
    { timeframe: "30 Days", price: "₦192", change: "-3.7%", fluctuation: "High" },
    { timeframe: "60 Days", price: "₦205", change: "-5.1%", fluctuation: "Medium" },
    { timeframe: "90 Days", price: "₦198", change: "-1.9%", fluctuation: "Low" },
    { timeframe: "1 Year", price: "₦220", change: "-7.2%", fluctuation: "Medium" },
  ],
};

const getFluctuationLabel = (changePercent: number): string => {
  const absChange = Math.abs(changePercent);
  if (absChange < 1) return "Very Low";
  if (absChange < 3) return "Low";
  if (absChange < 6) return "Medium";
  return "High";
};

const formatPrice = (priceUsd: number, exchangeRate: number): string => {
  const priceNgn = priceUsd * exchangeRate;
  return `₦${priceNgn.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
};

export default function CoinPriceHistory({ coin }: CoinPriceHistoryProps) {
  const key = (coin || "").toLowerCase();
  const symbol = COIN_SYMBOLS[key] || coin.toUpperCase();
  const coingeckoId = COINGECKO_IDS[key];

  const [historyData, setHistoryData] = useState<PriceHistoryEntry[]>(FALLBACK_DATA[key] || FALLBACK_DATA.trx);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coingeckoId) {
      setError("Coin not supported");
      return;
    }

    const fetchHistoricalData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Fetch current price and exchange rate
        const currentResponse = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoId}&vs_currencies=usd,ngn`
        );
        const currentData = await currentResponse.json();
        const currentPriceUsd = currentData[coingeckoId]?.usd || 0;
        const exchangeRate = currentData[coingeckoId]?.ngn ? currentData[coingeckoId].ngn / currentPriceUsd : 500; // Fallback exchange rate

        // Fetch market chart data for historical prices
        const historyResponse = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coingeckoId}/market_chart?vs_currency=usd&days=365&interval=daily`
        );
        const historyChartData = await historyResponse.json();
        const prices = historyChartData.prices || [];

        if (prices.length === 0) throw new Error("No price data available");

        // Calculate dates for each timeframe
        const today = prices[prices.length - 1];
        const sevenDaysAgo = prices[Math.max(0, prices.length - 7)];
        const thirtyDaysAgo = prices[Math.max(0, prices.length - 30)];
        const sixtyDaysAgo = prices[Math.max(0, prices.length - 60)];
        const ninetyDaysAgo = prices[Math.max(0, prices.length - 90)];
        const oneYearAgo = prices[0];

        const timeframes = [
          { name: "Today", current: today[1], historical: today[1] },
          { name: "7 Days", current: today[1], historical: sevenDaysAgo[1] },
          { name: "30 Days", current: today[1], historical: thirtyDaysAgo[1] },
          { name: "60 Days", current: today[1], historical: sixtyDaysAgo[1] },
          { name: "90 Days", current: today[1], historical: ninetyDaysAgo[1] },
          { name: "1 Year", current: today[1], historical: oneYearAgo[1] },
        ];

        const newData: PriceHistoryEntry[] = timeframes.map((tf) => {
          const changePercent = ((tf.current - tf.historical) / tf.historical) * 100;
          const changeStr = `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(1)}%`;
          const fluctuation = getFluctuationLabel(changePercent);
          const price = formatPrice(tf.current, exchangeRate);

          return {
            timeframe: tf.name,
            price,
            change: changeStr,
            fluctuation,
          };
        });

        setHistoryData(newData);
      } catch (err) {
        console.error("Failed to fetch price history:", err);
        setError("Price history unavailable");
        // Use fallback data
        setHistoryData(FALLBACK_DATA[key] || FALLBACK_DATA.trx);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistoricalData();
  }, [coin, coingeckoId, key]);

  const isPositiveChange = (change: string) => {
    return change.startsWith("+");
  };

  // Loading skeleton rows
  const SkeletonRow = () => (
    <tr className="border-b border-white/20 last:border-b-0 animate-pulse">
      <td className="px-6 py-6 text-gray-800 font-medium">
        <div className="h-4 bg-gray-300 rounded w-20"></div>
      </td>
      <td className="px-6 py-6 text-center">
        <div className="h-4 bg-gray-300 rounded w-24 mx-auto"></div>
      </td>
      <td className="px-6 py-6 text-center">
        <div className="h-4 bg-gray-300 rounded w-16 mx-auto"></div>
      </td>
      <td className="px-6 py-6 text-center">
        <div className="h-4 bg-gray-300 rounded w-20 mx-auto"></div>
      </td>
    </tr>
  );

  return (
    <section 
      className="relative w-full min-h-screen py-20 md:py-32 overflow-hidden" 
      style={{ 
        perspective: "1000px",
        backgroundImage: "url('https://res.cloudinary.com/dyqxhecge/image/upload/v1769758374/v2/Frame_1618869415_1_bmi7f2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center bottom",
        backgroundAttachment: "scroll",
      }}
    >
      
      {/* ===== LAYER 3: FLOATING TITLE & TABLE CONTAINER ===== */}
      <div className="relative z-[3] max-w-4xl mx-auto px-6 h-full flex flex-col items-center justify-center">
        
        {/* Title - Floating text */}
        <div className="mb-16 text-center">
          <h2 className="text-[32px] md:text-5xl font-bold tracking-tight leading-[108%]">
            <span className="text-[#FF6C24]">{symbol}</span>
            <span className="text-gray-800 ml-3">to NGN Price History</span>
          </h2>
        </div>

        {/* Glass Table Card */}
        <div
          className="w-full rounded-3xl overflow-hidden backdrop-blur-md"
          style={{
            background: "rgba(255, 255, 255, 0.75)",
            boxShadow:
              "0 20px 60px -10px rgba(150, 120, 200, 0.25), 0 8px 32px rgba(0, 0, 0, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Table Header */}
              <thead className="border-b border-white/30">
                <tr className="bg-white/20">
                  <th className="px-6 py-5 text-left font-semibold text-gray-700">
                    Timeframe
                  </th>
                  <th className="px-6 py-5 text-center font-semibold text-gray-700">
                    Price (₦)
                  </th>
                  <th className="px-6 py-5 text-center font-semibold text-gray-700">
                    Price Change
                  </th>
                  <th className="px-6 py-5 text-center font-semibold text-gray-700">
                    Fluctuation
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {error && !isLoading ? (
                  <tr className="border-b border-white/20">
                    <td colSpan={4} className="px-6 py-12 text-center text-gray-600">
                      Price history unavailable
                    </td>
                  </tr>
                ) : isLoading ? (
                  <>
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                    <SkeletonRow />
                  </>
                ) : (
                  historyData.map((row, index) => (
                    <tr
                      key={index}
                      className="border-b border-white/20 last:border-b-0 transition-colors hover:bg-white/10"
                    >
                      <td className="px-6 py-6 text-gray-800 font-medium">
                        {row.timeframe}
                      </td>
                      <td className="px-6 py-6 text-center text-gray-900 font-semibold">
                        {row.price}
                      </td>
                      <td className="px-6 py-6 text-center font-semibold">
                        <span
                          className={isPositiveChange(row.change) ? "text-emerald-600" : "text-rose-600"}
                        >
                          {row.change}
                        </span>
                      </td>
                      <td className="px-6 py-6 text-center text-gray-600 text-sm">
                        {row.fluctuation}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </section>
  );
}
