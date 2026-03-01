"use client";

import { useState, useEffect } from "react";

export interface MarketPrice {
  symbol: string;
  priceUsd: number;
  change24h: number;
  name: string;
}

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "tether", symbol: "USDT", name: "Tether" },
  { id: "binancecoin", symbol: "BNB", name: "BNB" },
  { id: "ripple", symbol: "XRP", name: "Ripple" },
];

const COINGECKO_API_URL = "https://api.coingecko.com/api/v3/simple/price";

export function useMarketPrices() {
  const [prices, setPrices] = useState<MarketPrice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPrices = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const coinIds = COINS.map((c) => c.id).join(",");
      const response = await fetch(
        `${COINGECKO_API_URL}?ids=${coinIds}&vs_currencies=usd&include_24hr_change=true`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch prices");
      }

      const data = await response.json();

      const marketPrices: MarketPrice[] = COINS.map((coin) => {
        const coinData = data[coin.id];
        if (!coinData) {
          return {
            symbol: coin.symbol,
            priceUsd: 0,
            change24h: 0,
            name: coin.name,
          };
        }

        return {
          symbol: coin.symbol,
          priceUsd: coinData.usd || 0,
          change24h: coinData.usd_24h_change || 0,
          name: coin.name,
        };
      }).filter((price) => price.priceUsd > 0); // Filter out invalid prices

      setPrices(marketPrices);
    } catch (err) {
      console.error("Error fetching market prices:", err);
      setError("Failed to load prices");
      // Keep last known prices on error
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchPrices();

    // Refresh every 45 seconds
    const interval = setInterval(fetchPrices, 45000);

    return () => clearInterval(interval);
  }, []);

  return { prices, isLoading, error };
}
