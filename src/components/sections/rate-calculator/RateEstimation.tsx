"use client";

import React, { useEffect, useMemo, useState } from "react";

function formatAmount(amount: number | string, decimals = 2) {
  const n = Number(amount) || 0;
  return n.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * API types
 */
interface CryptoRateItem {
  currency: string;
  data: {
    data: {
      naira: number;
    };
  };
}

interface GiftcardRateItem {
  store: string;
  valueInNaira: number;
}

/**
 * Giftcard mapping (important!)
 * We convert dropdown → API value
 */
const giftcardMap: Record<string, string> = {
  "steam": "Steam",
  "razer-gold": "Razer Gold",
  "itunes": "Itunes",
  "footlocker": "Footlocker",
  "nike": "Nike",
  "sephora": "Sephora",
};

const RateEstimation: React.FC = () => {
  const [tab, setTab] = useState<"crypto" | "giftcard">("crypto");
  const [selectedCoin, setSelectedCoin] = useState<string>("btc");
  const [selectedCard, setSelectedCard] = useState<string>("steam");

  const coinOptions = useMemo(
    () => [
      { name: "Bitcoin", code: "btc" },
      { name: "Ethereum", code: "eth" },
      { name: "Tether", code: "usdt" },
      { name: "Litecoin", code: "ltc" },
      { name: "BNB", code: "bnb" },
    ],
    []
  );

  // Giftcards now use slugs
  const cardOptions = useMemo(
    () => [
      { label: "Steam", slug: "steam" },
      { label: "Razer Gold", slug: "razer-gold" },
      { label: "Itunes", slug: "itunes" },
      { label: "Footlocker", slug: "footlocker" },
      { label: "Nike", slug: "nike" },
      { label: "Sephora", slug: "sephora" },
    ],
    []
  );

  const [cryptoRates, setCryptoRates] = useState<CryptoRateItem[]>([]);
  const [giftcardRates, setGiftcardRates] = useState<GiftcardRateItem[]>([]);
  const [loading, setLoading] = useState(false);

  const dollarAmount = 100;

  const readQueryParams = () => {
    if (typeof window === "undefined") return {};
    const params = new URLSearchParams(window.location.search);
    return {
      tab: (params.get("tab") || "").toLowerCase(),
      coin: (params.get("coin") || "").toLowerCase(),
      card: (params.get("card") || "").toLowerCase(),
    };
  };

  const updateUrlParams = (params: Record<string, string | null>) => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);

    Object.entries(params).forEach(([key, value]) => {
      if (!value) url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    });

    const newUrl = `${url.pathname}${url.search}`;
    window.history.pushState({}, "", newUrl);
  };

  const fetchCryptoRates = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_APP_API_URL}/v2/dynamic-crypto/coins-v2-100dollars`
      );
      const data = await res.json();
      setCryptoRates(Array.isArray(data) ? data : []);
    } catch (err) {
      setCryptoRates([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchGiftcardRates = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_APP_API_URL}/v2/giftcards/giftcards/100-dollar-values`
      );
      const data = await res.json();
      setGiftcardRates(Array.isArray(data) ? data : []);
    } catch (err) {
      setGiftcardRates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const { tab: qTab, coin: qCoin, card: qCard } = readQueryParams();

    if (qTab === "giftcard") {
      setTab("giftcard");
      if (qCard && giftcardMap[qCard]) {
        setSelectedCard(qCard);
      }
    } else {
      setTab("crypto");
      if (qCoin) {
        const valid = coinOptions.some((c) => c.code === qCoin);
        if (valid) setSelectedCoin(qCoin);
      }
    }

    fetchCryptoRates();
    fetchGiftcardRates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTabChange = (newTab: "crypto" | "giftcard") => {
    setTab(newTab);

    if (newTab === "crypto") {
      updateUrlParams({
        tab: "crypto",
        coin: selectedCoin,
        card: null,
      });
    } else {
      updateUrlParams({
        tab: "giftcard",
        card: selectedCard,
        coin: null,
      });
    }
  };

  const handleCoinChange = (coin: string) => {
    setSelectedCoin(coin);
    setTab("crypto");

    updateUrlParams({
      tab: "crypto",
      coin,
      card: null,
    });
  };

  const handleCardChange = (cardSlug: string) => {
    setSelectedCard(cardSlug);
    setTab("giftcard");

    updateUrlParams({
      tab: "giftcard",
      card: cardSlug,
      coin: null,
    });
  };

  const selectedCryptoRate = useMemo(() => {
    return cryptoRates.find(
      (c) => c.currency.toLowerCase() === selectedCoin.toLowerCase()
    );
  }, [cryptoRates, selectedCoin]);

  const selectedGiftcardRate = useMemo(() => {
    return giftcardRates.find(
      (g) => g.store.toLowerCase() === giftcardMap[selectedCard].toLowerCase()
    );
  }, [giftcardRates, selectedCard]);

  return (
    <section className="overflow-hidden max-w-screen-xl mx-6 md:mx-auto mt-16 pt-8 pb-12 px-6 rounded-[24px] bg-white/5">

     

    
    </section>
  );
};

export default RateEstimation;
