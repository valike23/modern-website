"use client";

import { useMarketPrices } from "@/hooks/useMarketPrices";
import Image from "next/image";

const MarketTicker = () => {
  const { prices, isLoading } = useMarketPrices();

  if (isLoading && prices.length === 0) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 flex" style={{ height: '40.32px', borderBottom: 'none' }}>
        <div className="bg-[#FF6C24] flex items-center justify-center px-6 rounded-bl-none" style={{ minWidth: '200px', borderBottom: 'none' }}>
          <p className="text-white text-sm font-medium">Today&apos;s Market Prices</p>
        </div>
        <div 
          className="flex-1 flex items-center justify-center relative"
          style={{
            backgroundImage: 'url(https://res.cloudinary.com/dyqxhecge/image/upload/v1770130666/v2/image_339_jmwixu.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            borderBottom: '2px solid #FF6C24',
          }}
        >
          <div className="absolute inset-0 bg-[#1A1A1A]/80"></div>
          <p className="text-white text-sm relative z-10">Loading market data...</p>
        </div>
      </div>
    );
  }

  if (prices.length === 0) {
    return null;
  }

  // Duplicate prices multiple times for seamless loop
  const duplicatedPrices = [...prices, ...prices, ...prices];

  const formatPrice = (price: number): string => {
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    } else if (price < 1000) {
      return `$${price.toFixed(2)}`;
    } else {
      return `$${price.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
    }
  };

  const formatChange = (change: number): string => {
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(2)}%`;
  };

  const getIconPath = (symbol: string) => {
    const iconName = symbol.toLowerCase();
    const availableIcons = ['btc', 'eth', 'usdt', 'bnb', 'xrp', 'ltc', 'trx', 'sol', 'usdc'];
    if (availableIcons.includes(iconName)) {
      return `/assets/icons/${iconName}.svg`;
    }
    return `/assets/icons/default-crypto.svg`;
  };

  return (
    <>
      <div
        className="fixed bottom-0 left-0 right-0 z-50 flex overflow-hidden"
        style={{ height: '40.32px', borderBottom: 'none' }}
        aria-live="polite"
        aria-label="Live cryptocurrency market prices"
      >
        {/* Static Header - Left Side */}
        <div className="bg-[#FF6C24] flex items-center justify-center px-4 md:px-6 rounded-bl-none flex-shrink-0" style={{ minWidth: '180px', borderBottom: 'none' }}>
          <p className="text-white text-sm font-medium whitespace-nowrap">Today&apos;s Market Prices</p>
        </div>

        {/* Scrolling Ticker - Right Side */}
        <div 
          className="flex-1 overflow-hidden relative"
          style={{
            backgroundImage: 'url(https://res.cloudinary.com/dyqxhecge/image/upload/v1770130666/v2/image_339_jmwixu.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            borderBottom: '2px solid #FF6C24',
          }}
        >
          <div className="absolute inset-0 bg-[#1A1A1A]/80"></div>
          <div className="market-ticker-wrapper h-full relative z-10">
            <ul className="market-ticker-list">
              {duplicatedPrices.map((price, index) => (
                <li
                  key={`${price.symbol}-${index}`}
                  className="market-ticker-item"
                >
                  {/* Coin Icon */}
                  <div className="flex-shrink-0 w-5 h-5 relative">
                    <Image
                      src={getIconPath(price.symbol)}
                      alt={price.symbol}
                      width={20}
                      height={20}
                      className="object-contain"
                      onError={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          parent.style.display = "none";
                        }
                      }}
                    />
                  </div>

                  {/* Coin Symbol and Price */}
                  <span className="text-white text-sm font-medium">
                    {price.symbol} = {formatPrice(price.priceUsd)}
                  </span>

                  {/* Change */}
                  <span
                    className={`text-sm font-semibold ${
                      price.change24h > 0 ? "text-green-400" : price.change24h < 0 ? "text-red-400" : "text-red-400"
                    }`}
                  >
                    {formatChange(price.change24h)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .market-ticker-wrapper {
          width: 100%;
          overflow: hidden;
          position: relative;
          display: flex;
          align-items: center;
          height: 100%;
        }

        .market-ticker-list {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          white-space: nowrap;
          animation: marketTickerScroll 30s linear infinite;
          will-change: transform;
          height: 100%;
        }

        .market-ticker-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: white;
          flex-shrink: 0;
        }

        @keyframes marketTickerScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .market-ticker-list {
            animation: none;
          }
        }

        .market-ticker-wrapper:hover .market-ticker-list {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
};

export default MarketTicker;
