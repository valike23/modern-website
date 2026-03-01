"use client";

import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import useAppStoreRedirect from "@/hooks/useAppStoreRedirect";

interface CryptoRateItem {
  currency: string;
  data: {
    data: {
      naira: number;
    };
  };
}

interface CryptoInfo {
  name: string;
  code: string;
}

const CRYPTO_LIST: CryptoInfo[] = [
  { name: "Bitcoin", code: "BTC" },
  { name: "Ethereum", code: "ETH" },
  { name: "Tether", code: "USDT" },
  { name: "Litecoin", code: "LTC" },
  { name: "BNB", code: "BNB" },
  { name: "Solana", code: "SOL" },
];

const formatNaira = (amount: number | undefined | null): string => {
  if (!amount && amount !== 0) {
    return "—";
  }
  const num = Number(amount);
  return `₦${num.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
};

const RateEstimationGrid = () => {
  const params = useSearchParams();
  const [cryptoRates, setCryptoRates] = useState<CryptoRateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const handleAppStoreRedirect = useAppStoreRedirect();

  const selectedCoin = useMemo(() => {
    const coin = params.get("coin");
    return coin ? coin.toLowerCase() : null;
  }, [params]);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_APP_API_URL}/v2/dynamic-crypto/coins-v2-100dollars`
        );
        const data = await response.json();
        setCryptoRates(Array.isArray(data) ? data : []);
      } catch (error) {
        setCryptoRates([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  // Hide this section when a coin is selected
  if (selectedCoin) {
    return null;
  }

  const getRateForCrypto = (code: string): number | null => {
    const rateItem = cryptoRates.find(
      (item) => item.currency.toUpperCase() === code.toUpperCase()
    );
    return rateItem?.data?.data?.naira ?? null;
  };

  return (
    <div className="mt-48 max-w-screen-xl mx-auto px-6">
      <div
        className="rounded-[28px] overflow-hidden"
        style={{
          backgroundImage: "url(https://res.cloudinary.com/dyqxhecge/image/upload/v1769752431/v2/Frame_1261153533_sdyina.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 p-6 md:p-10 lg:p-12">
          {/* Left Column: Title, Description, CTA */}
          <div className="flex flex-col justify-center order-2 md:order-1">
            <h2 className="text-2xl text-[28px] md:text-3xl lg:text-4xl font-bold leading-tight mb-4 md:mb-6">
              <span style={{ color: "#FF6C24" }}>Cryptocurrency</span>{" "}
              <span style={{ color: "#FFFFFF" }}>rates in Nigeria today</span>
            </h2>
            <p
              className="text-sm md:text-base lg:text-lg mb-6 md:mb-8 leading-relaxed"
              style={{ color: "rgba(255, 255, 255, 0.85)" }}
            >

              Looking to cash out your crypto? We&apos;ve got the latest sell rates
              for crypto in Nigeria right now.
            </p>
            <div>
              <button
                onClick={handleAppStoreRedirect}
                className="inline-flex items-center justify-center rounded-xl text-white font-medium py-3 px-7 text-base"
                style={{
                  background:
                    "linear-gradient(90deg, #FF6C24 0%, #FFC559 100%)",
                }}
              >
                Sell Crypto for Naira
              </button>
            </div>
          </div>

          {/* Right Column: Dark Gradient Grid */}
          <div
            className="rounded-[20px] p-8 md:p-10 order-1 md:order-2 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)",
            }}
          >
            {/* Top-left glow overlay */}
            <div
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at top left, rgba(255, 211, 128, 0.12), transparent 60%)",
              }}
            />

            <div className="relative z-10">
              {/* Grid Header */}
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/10 mb-4">
                <div
                  className="text-xs md:text-sm font-medium"
                  style={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Crypto amount
                </div>
                <div
                  className="text-xs md:text-sm font-medium text-right"
                  style={{ color: "rgba(255, 255, 255, 0.6)" }}
                >
                  Your payout
                </div>
              </div>

              {/* Grid Rows */}
              <div className="space-y-5">
                {CRYPTO_LIST.map((crypto) => {
                  const rate = getRateForCrypto(crypto.code);
                  return (
                    <div
                      key={crypto.code}
                      className="grid grid-cols-2 gap-4 items-center"
                    >
                      <div
                        className="text-xs md:text-sm lg:text-base"
                        style={{ color: "#FFFFFF" }}
                      >
                        {loading ? (
                          <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>
                            Loading...
                          </span>
                        ) : (
                          <>
                            How much is $100{" "}
                            <span className="font-semibold">
                              {crypto.name}
                            </span>{" "}
                            in Naira?
                          </>
                        )}
                      </div>
                      <div
                        className="text-right text-sm md:text-base lg:text-lg"
                        style={{ color: "#FFD380", fontWeight: 600 }}
                      >
                        {loading ? (
                          <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>
                            —
                          </span>
                        ) : (
                          formatNaira(rate)
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateEstimationGrid;

