"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";

export interface CoinConversionTableProps {
  coin: string;
}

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

// Fixed conversion amounts
const COIN_AMOUNTS = [1, 2, 5, 10];
const NGN_AMOUNTS = [1000, 10000, 100000, 1000000];

const formatNGN = (value: number): string => {
  return `₦${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
};

const formatCoinAmount = (value: number): string => {
  // Max 4 decimals, trim trailing zeros
  const formatted = value.toFixed(4);
  return formatted.replace(/\.?0+$/, "");
};

export default function CoinConversionTable({ coin }: CoinConversionTableProps) {
  const key = (coin || "").toLowerCase();
  const symbol = COIN_SYMBOLS[key] || coin.toUpperCase();
  const coingeckoId = COINGECKO_IDS[key];

  const [coinPriceNGN, setCoinPriceNGN] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Fetch price function
  const fetchPrice = useCallback(async (abortSignal?: AbortSignal) => {
    if (!coingeckoId) {
      setError("Coin not supported");
      return;
    }

    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoId}&vs_currencies=ngn`,
        { signal: abortSignal }
      );
      const data = await response.json();
      const price = data[coingeckoId]?.ngn;

      if (!price) {
        throw new Error("Price data not found");
      }

      setCoinPriceNGN(price);
      setError(null);
    } catch (err: any) {
      if (err.name !== "AbortError") {
        console.error("Failed to fetch price:", err);
        setError("Pricing unavailable");
      }
    }
  }, [coingeckoId]);

  // Initial fetch and setup interval
  useEffect(() => {
    if (!coingeckoId) {
      setError("Coin not supported");
      return;
    }

    // Trigger animation on coin change
    setIsAnimating(true);
    const animTimer = setTimeout(() => setIsAnimating(false), 300);

    setIsLoading(true);

    // Cancel any previous requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Initial fetch
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    fetchPrice(abortController.signal).finally(() => {
      setIsLoading(false);
    });

    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set up auto-refresh interval (60 seconds)
    intervalRef.current = setInterval(() => {
      fetchPrice();
    }, 60000);

    return () => {
      clearTimeout(animTimer);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [coin, coingeckoId, fetchPrice]);

  const LoadingRow = () => (
    <tr className="border-b border-gray-100/50 last:border-b-0 animate-pulse">
      <td className="px-6 py-4">
        <div className="h-4 bg-gray-300 rounded w-12"></div>
      </td>
      <td className="px-6 py-4">
        <div className="h-4 bg-gray-300 rounded w-32"></div>
      </td>
    </tr>
  );

  const TableValueCell = ({ children }: { children: React.ReactNode }) => (
    <div
      style={{
        opacity: isAnimating ? 0.5 : 1,
        transform: isAnimating ? "translateY(-4px)" : "translateY(0)",
        transition: "all 300ms ease-out",
      }}
    >
      {children}
    </div>
  );

  return (
    <section className="w-full py-16 md:py-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6">
        
        {/* Parent Card Wrapper */}
        <div className="rounded-3xl p-8 md:p-10 bg-amber-50/40 border border-amber-100/40">
          
          {/* Section Title with Live Indicator */}
          <div className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="animate-pulse inline-block w-2 h-2 bg-emerald-500 rounded-full"></span>
              <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">Live pricing data</span>
            </div>
            <h2 className="text-[32px] md:text-5xl font-bold text-gray-900 mb-2 leading-[108%]">
              Real-Time <span>{symbol}</span> → <span className="text-[#FF6C24]">NGN</span> Conversion Table
            </h2>
            <p className="text-gray-600 text-sm md:text-base">See your coin price quick</p>
          </div>

          {/* Error State */}
          {error && !isLoading && (
            <div className="text-center py-12 bg-gray-50 rounded-2xl">
              <p className="text-gray-600">Pricing unavailable</p>
            </div>
          )}

          {/* Tables Grid */}
          {!error && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              
              {/* Left Table: COIN to NGN */}
              <div className="bg-amber-50 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-6 py-6 border-b border-amber-100">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Convert {symbol} to NGN
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-amber-100/50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          {symbol}
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-medium text-gray-700">
                          NGN
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {isLoading ? (
                        <>
                          <LoadingRow />
                          <LoadingRow />
                          <LoadingRow />
                          <LoadingRow />
                        </>
                      ) : coinPriceNGN ? (
                        COIN_AMOUNTS.map((amount) => (
                          <tr
                            key={`coin-to-ngn-${amount}`}
                            className="border-b border-amber-100/50 last:border-b-0 hover:bg-amber-100/20 transition-colors"
                          >
                            <td className="px-6 py-4 text-gray-800 font-medium">
                              {amount}
                            </td>
                            <td className="px-6 py-4 text-right text-gray-900 font-semibold">
                              <TableValueCell>
                                {formatNGN(amount * coinPriceNGN)}
                              </TableValueCell>
                            </td>
                          </tr>
                        ))
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Table: NGN to COIN */}
              <div className="bg-orange-50 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-6 py-6 border-b border-orange-100">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Convert NGN to {symbol}
                  </h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-orange-100/50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700">
                          NGN
                        </th>
                        <th className="px-6 py-4 text-right text-sm font-medium text-gray-700">
                          {symbol}
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {isLoading ? (
                        <>
                          <LoadingRow />
                          <LoadingRow />
                          <LoadingRow />
                          <LoadingRow />
                        </>
                      ) : coinPriceNGN ? (
                        NGN_AMOUNTS.map((amount) => (
                          <tr
                            key={`ngn-to-coin-${amount}`}
                            className="border-b border-orange-100/50 last:border-b-0 hover:bg-orange-100/20 transition-colors"
                          >
                            <td className="px-6 py-4 text-gray-800 font-medium">
                              {formatNGN(amount)}
                            </td>
                            <td className="px-6 py-4 text-right text-gray-900 font-semibold">
                              <TableValueCell>
                                {formatCoinAmount(amount / coinPriceNGN)}
                              </TableValueCell>
                            </td>
                          </tr>
                        ))
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </section>
  );
}
