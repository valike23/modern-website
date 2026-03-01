"use client";

import { useState, useMemo } from "react";

export interface CoinPriceGraphProps {
  coin: string;
}

type TimeRange = "1h" | "24h" | "1w" | "1m";

interface PricePoint {
  time: string;
  price: number;
}

// Mock data generator - replace with API call when available
const generateMockData = (
  coin: string,
  range: TimeRange
): { currentPrice: number; data: PricePoint[] } => {
  const basePrices: Record<string, number> = {
    btc: 93944.75,
    eth: 3500.0,
    usdt: 1.0,
    ltc: 88.86,
    bnb: 600.0,
    trx: 0.064,
  };

  const basePrice = basePrices[coin.toLowerCase()] || 1000;
  const currentPrice = basePrice * (0.98 + Math.random() * 0.04);

  const points: PricePoint[] = [];
  const now = new Date();
  let intervalMinutes = 5;
  let dataPoints = 12;

  switch (range) {
    case "1h":
      intervalMinutes = 5;
      dataPoints = 12;
      break;
    case "24h":
      intervalMinutes = 60;
      dataPoints = 24;
      break;
    case "1w":
      intervalMinutes = 1440; // 1 day
      dataPoints = 7;
      break;
    case "1m":
      intervalMinutes = 1440 * 2; // 2 days
      dataPoints = 15;
      break;
  }

  for (let i = dataPoints; i >= 0; i--) {
    const time = new Date(now.getTime() - i * intervalMinutes * 60000);
    const price = currentPrice * (0.95 + Math.random() * 0.1);
    points.push({
      time: time.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      price,
    });
  }

  return { currentPrice, data: points };
};

const COIN_NAMES: Record<string, string> = {
  btc: "Bitcoin",
  eth: "Ethereum",
  usdt: "Tether USDT",
  ltc: "Litecoin",
  bnb: "BNB",
  trx: "Tron",
};

export default function CoinPriceGraph({ coin }: CoinPriceGraphProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("1h");
  const key = (coin || "").toLowerCase();
  const coinName = COIN_NAMES[key] || coin.toUpperCase();

  const { currentPrice, data } = useMemo(
    () => generateMockData(key, timeRange),
    [key, timeRange]
  );

  if (!COIN_NAMES[key]) return null;

  // Calculate chart dimensions and scaling
  const chartWidth = 800;
  const chartHeight = 300;
  const padding = { top: 40, right: 40, bottom: 60, left: 60 };
  const graphWidth = chartWidth - padding.left - padding.right;
  const graphHeight = chartHeight - padding.top - padding.bottom;

  const prices = data.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice || 1;

  // Convert price points to SVG coordinates
  const points = data.map((point, index) => {
    const x =
      padding.left + (index / (data.length - 1)) * graphWidth || padding.left;
    const y =
      padding.top +
      graphHeight -
      ((point.price - minPrice) / priceRange) * graphHeight;
    return { x, y, price: point.price, time: point.time };
  });

  // Create path for the line
  const pathData = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  // Create path for the area fill
  const areaPath = `${pathData} L ${points[points.length - 1].x} ${
    padding.top + graphHeight
  } L ${points[0].x} ${padding.top + graphHeight} Z`;

  // Format price for display
  const formatPrice = (price: number): string => {
    if (price >= 1000) {
      return `${(price / 1000).toFixed(2)}K`;
    }
    return price.toFixed(2);
  };

  const formatFullPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <section className="max-w-screen-xl mx-auto px-6 mt-24 sm:mt-28 md:mt-24">
      <div className="rounded-[24px] bg-white border border-gray-200 p-6 md:p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[#1C1C1C] text-[18px] md:text-3xl font-bold leading-[108%]">
            Current {coinName} Price Chart in USD
          </h2>
          <div className="bg-[#10B981] rounded-lg px-4 py-2">
            <span className="text-white font-bold text-sm md:text-base">
              {formatFullPrice(currentPrice)} USD
            </span>
          </div>
        </div>

        {/* Chart */}
        <div className="w-full overflow-x-auto">
          <svg
            width={chartWidth}
            height={chartHeight}
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-auto"
          >
            {/* Y-axis labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const price = minPrice + priceRange * (1 - ratio);
              const y = padding.top + graphHeight * ratio;
              return (
                <g key={ratio}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={padding.left - 5}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeWidth="1"
                  />
                  <text
                    x={padding.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="text-xs fill-[#6B7280]"
                  >
                    {formatPrice(price)}
                  </text>
                </g>
              );
            })}

            {/* X-axis labels */}
            {data.map((point, index) => {
              if (index % Math.ceil(data.length / 7) !== 0 && index !== data.length - 1)
                return null;
              const x = padding.left + (index / (data.length - 1)) * graphWidth;
              return (
                <text
                  key={index}
                  x={x}
                  y={chartHeight - padding.bottom + 20}
                  textAnchor="middle"
                  className="text-xs fill-[#6B7280]"
                >
                  {point.time}
                </text>
              );
            })}

            {/* Area fill */}
            <path
              d={areaPath}
              fill="url(#areaGradient)"
              opacity="0.2"
            />

            {/* Line */}
            <path
              d={pathData}
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Time range selector */}
        <div className="flex gap-2 mt-6 justify-center md:justify-start">
          {(["1h", "24h", "1w", "1m"] as TimeRange[]).map((range) => {
            const labels: Record<TimeRange, string> = {
              "1h": "1 Hour",
              "24h": "24 Hours",
              "1w": "1 Week",
              "1m": "1 Month",
            };
            const isActive = timeRange === range;
            return (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#374151] text-white"
                    : "bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]"
                }`}
              >
                {labels[range]}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

