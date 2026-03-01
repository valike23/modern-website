"use client";

import Button from "@/components/global/Button";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Country, Store } from "@/types";
import { useSearchParams, useRouter } from "next/navigation";
import LiveRates from "./LiveRates";
import RateEstimationGrid from "./RateEstimationGrid";
import { useDebounce } from "@/hooks/useDebounce";
import { formatAmount } from "@/utils/formatAmount";

const rateCache = new Map<string, number>();

const Hero = () => {
  const router = useRouter();
  const query = useSearchParams();

  /** =========================
   *  READ URL INITIAL VALUES
   *  =========================*/
  const tabParam = query.get("tab") || "crypto";
  const coinParam = query.get("coin") || "";
  const amountParam = query.get("amount") || "";
  const storeParam = query.get("store") || "";
  const countryParam = query.get("country") || "";
  const subParam = query.get("sub") || "";

  /** =========================
   *  UI STATES
   *  =========================*/
  const [tab, setTab] = useState<"crypto" | "giftcard">(tabParam as any);

  const [stores, setStores] = useState<Store[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [coins, setCoins] = useState<{
    data: { coins: { name: string; shortName: string; status?: string }[] };
  }>();

  const [selectedStore, setSelectedStore] = useState(storeParam);
  const [selectedCountry, setSelectedCountry] = useState(countryParam);
  const [selectedRate, setSelectedRate] = useState<number>(
    subParam ? Number(subParam) : 0
  );
  const [selectedCoin, setSelectedCoin] = useState(coinParam);
  const [selectedSubCard, setSelectedSubCard] = useState(subParam);

  const [amount, setAmount] = useState(amountParam);
  const [nairaAmount, setNairaAmount] = useState(0);

  const debouncedAmount = useDebounce(amount, 500);

  /** =========================
   *  SYNC UI STATE → URL
   *  =========================*/
  const updateUrl = (params: Record<string, string | null>) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);

    Object.entries(params).forEach(([key, value]) => {
      if (!value) url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    });

    // Use pathname + search so we don't accidentally include full URL origin twice
    const newUrl = `${url.pathname}${url.search}`;
    window.history.pushState({}, "", newUrl);
  };

  /** =========================
   *  Giftcard Options Derived
   *  =========================*/
  const countryOptions = useMemo(() => {
    const countryIds = [] as string[];
    const activeStore = stores.find((store) => store.name === selectedStore);

    activeStore?.giftcards.forEach((giftcard) => {
      if (!countryIds.includes(giftcard.country)) {
        countryIds.push(giftcard.country);
      }
    });

    return countries.filter((c) => countryIds.includes(c.id));
  }, [countries, selectedStore, stores]);

  const giftcardSubOptions = useMemo(() => {
    const activeStore = stores.find((store) => store.name === selectedStore);
    const activeCountry = countries.find(
      (country) => country.name === selectedCountry
    );

    const filtered = activeStore?.giftcards.filter(
      (giftcard) => giftcard.country === activeCountry?.id
    );

    return filtered?.map((card) => ({
      name: `${card.name} (${card.type}) ${activeCountry?.currencySymbol}${card.cardMin} - ${activeCountry?.currencySymbol}${card.cardMax}`,
      rate: card.rate,
    }));
  }, [stores, selectedStore, selectedCountry, countries]);

  /** =========================
   *  CRYPTO RATE FETCH
   *  =========================*/
  const fetchRate = useCallback(async () => {
    if (!debouncedAmount || !selectedCoin) {
      setNairaAmount(0);
      setSelectedRate(0);
      return;
    }

    const cacheKey = `${selectedCoin}_${debouncedAmount}`;

    if (rateCache.has(cacheKey)) {
      const cached = rateCache.get(cacheKey)!;
      const rate = cached / Number(debouncedAmount);
      setSelectedRate(Number(rate.toFixed(2)));
      setNairaAmount(cached);
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_APP_API_URL}/v2/dynamic-crypto/get-sell-quote`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            currency: selectedCoin,
            amount: Number(debouncedAmount),
          }),
        }
      );
      const data = await res.json();
      if (data?.data) {
        const naira = Number(data.data.naira.toFixed(2));
        rateCache.set(cacheKey, naira);
        const rate = naira / Number(debouncedAmount);
        setSelectedRate(Number(rate.toFixed(2)));
        setNairaAmount(naira);
        // keep amount param in URL so shareable
        updateUrl({ amount: debouncedAmount });
      } else {
        setNairaAmount(0);
      }
    } catch (err) {
      console.error("fetchRate error", err);
      setNairaAmount(0);
    }
  }, [debouncedAmount, selectedCoin]);

  /** =========================
   *  LOAD STORES, COUNTRIES, COINS
   *  =========================*/
  useEffect(() => {
    fetchStores();
    fetchCountries();
    fetchCoins();
    // intentionally run on mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchRate();
  }, [debouncedAmount, fetchRate, selectedCoin]);

  /** API fetchers */
  const fetchStores = async () => {
    try {
      const r = await fetch(
        process.env.NEXT_PUBLIC_APP_API_URL + "/v2/giftcards-admin/trendy/stores"
      );
      const data = await r.json();
      setStores(data || []);
    } catch (err) {
      console.error("fetchStores error", err);
      setStores([]);
    }
  };

  const fetchCountries = async () => {
    try {
      const r = await fetch(
        process.env.NEXT_PUBLIC_APP_API_URL +
          "/v2/giftcards-admin/trendy/contries"
      );
      const data = await r.json();
      setCountries(data || []);
    } catch (err) {
      console.error("fetchCountries error", err);
      setCountries([]);
    }
  };

  const fetchCoins = async () => {
    try {
      const r = await fetch(
        process.env.NEXT_PUBLIC_APP_API_URL + "/v2/dynamic-crypto/coins-v2"
      );
      const data = await r.json();
      data.data.coins = data.data.coins.filter(
        (coin: any) => coin.status === "active"
      );
      setCoins(data);
    } catch (err) {
      console.error("fetchCoins error", err);
      setCoins(undefined);
    }
  };

  /** =========================
   *  HANDLERS — sync with URL
   *  =========================*/
  const handleTabSwitch = (newTab: "crypto" | "giftcard") => {
    setTab(newTab);
    updateUrl({ tab: newTab });
    setAmount("");
    setSelectedRate(0);
    setNairaAmount(0);
  };

  const handleCoinChange = (coin: string) => {
    setSelectedCoin(coin);
    updateUrl({
      tab: "crypto",
      coin,
      amount: amount || "",
    });
  };

  const handleStoreChange = (store: string) => {
    setSelectedStore(store);
    updateUrl({
      tab: "giftcard",
      store,
    });
  };

  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    updateUrl({
      tab: "giftcard",
      store: selectedStore,
      country,
    });
  };

  const handleSubChange = (rate: number) => {
    setSelectedRate(rate);
    updateUrl({
      tab: "giftcard",
      store: selectedStore,
      country: selectedCountry,
      sub: String(rate),
    });
  };

  const handleAmountChange = (value: string) => {
    setAmount(value);
    updateUrl({
      amount: value,
      tab,
      ...(tab === "crypto"
        ? { coin: selectedCoin }
        : {
            store: selectedStore,
            country: selectedCountry,
            sub: selectedRate ? String(selectedRate) : null,
          }),
    });
  };

  /** =========================
   *  UI Layout (unchanged from original design)
   *  =========================*/
  return (
    <div className="min-h-[165vh]">
      <section
        id="hero"
        className="min-h-[105vh] py-28 relative overflow-hidden bg-[url('https://res.cloudinary.com/dyqxhecge/image/upload/v1769613659/v2/rate-hero_qbijzg.png')] sm:bg-[url('https://res.cloudinary.com/dyqxhecge/image/upload/v1769613659/v2/rate-hero_qbijzg.png')] bg-cover bg-no-repeat sm:bg-center rounded-b-3xl md:rounded-b-[40px]"
      >
        <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t to-[#00000000] from-[#000000] md:hidden"></div>
      </section>

      <div className="relative">
        <div className="absolute -top-72 inset-x-0 max-w-3xl mx-auto px-6">
          <h1 className="text-[32px] md:text-5xl leading-[108%] tracking-[-4%] text-white md:text-center capitalize">
            Know Your <br className="md:hidden" />  Crypto Value,{" "}
            <br className="md:hidden" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
              In Seconds
            </span>
          </h1>

          <p className="mt-5 md:mt-7 leading-[120%] text-white md:text-center max-w-[596px] mx-auto">
            Check our live rates and see exactly how much you’ll get in your
            bank account—fast, accurate, and real-time.
          </p>

          <div className="mt-10">
            <div
              className="bg-white py-6 px-5 md:px-9 rounded-3xl border-2 border-[#000000]/5"
              style={{
                boxShadow: "36px 46px 64.9px 36px #89250012",
              }}
            >
              {/* <div className="py-3 px-3.5 bg-[#DAD2CC4F] rounded-[14px] flex gap-2">
                <div
                  className={`w-full rounded-xl p-0.5 ${
                    tab === "giftcard"
                      ? "bg-gradient-to-r from-[#FF6C24] to-[#FFD380]"
                      : ""
                  }`}
                >
                  <div
                    className={`py-2.5 md:py-5 md:text-xl text-center rounded-xl cursor-pointer ${
                      tab === "giftcard"
                        ? "bg-white text-[#332B25]"
                        : "bg-transparent text-[#0000008C]"
                    }`}
                    onClick={() => {
                      handleTabSwitch("giftcard");
                      // keep previous behavior: reset amount and rate
                      setAmount("");
                      setSelectedRate(0);
                    }}
                  >
                    Giftcard
                  </div>
                </div>
                <div
                  className={`w-full rounded-xl p-0.5 ${
                    tab === "crypto"
                      ? "bg-gradient-to-r from-[#FF6C24] to-[#FFD380]"
                      : ""
                  }`}
                >
                  <div
                    className={`py-2.5 md:py-5 md:text-xl text-center rounded-xl cursor-pointer ${
                      tab === "crypto"
                        ? "bg-white text-[#332B25]"
                        : "bg-transparent text-[#0000008C]"
                    }`}
                    onClick={() => {
                      handleTabSwitch("crypto");
                      setAmount("");
                      setSelectedRate(0);
                    }}
                  >
                    Crypto
                  </div>
                </div>
              </div> */}

              {/* Giftcard Tab */}
              {tab === "giftcard" && (
                <div className="mt-8 grid sm:grid-cols-2 gap-x-2.5 gap-y-3 overflow-hidden">
                  <select
                    value={selectedStore}
                    onChange={(e) => handleStoreChange(e.target.value)}
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 cursor-pointer focus:outline-none"
                  >
                    <option value="">Select giftcard</option>
                    {stores.map((store, index) => (
                      <option
                        key={index}
                        value={store.name}
                        className="flex gap-2 items-center"
                      >
                        {store.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedCountry}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 cursor-pointer focus:outline-none"
                  >
                    <option value="">Select country</option>
                    {countryOptions.map((country, index) => (
                      <option key={index} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedRate}
                    onChange={(e) => handleSubChange(Number(e.target.value))}
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 cursor-pointer focus:outline-none"
                  >
                    <option value="0">Select sub-category</option>
                    {giftcardSubOptions?.map((giftcard, index) => (
                      <option key={index} value={giftcard.rate}>
                        {giftcard.name}
                      </option>
                    ))}
                  </select>
                  <input
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    type="number"
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 focus:outline-none"
                  />
                </div>
              )}

              {/* Crypto Tab */}
              {tab === "crypto" && (
                <div className="mt-8 grid sm:grid-cols-2 gap-x-2.5 gap-y-3">
                  <select
                    value={selectedCoin}
                    onChange={(e) => handleCoinChange(e.target.value)}
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 cursor-pointer focus:outline-none capitalize"
                  >
                    <option value="">Select crypto</option>
                    {coins?.data?.coins.map((coin, index) => (
                      <option key={index} value={coin.shortName}>
                        {coin.name}
                      </option>
                    ))}
                  </select>

                  <input
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    type="text"
                    className="border border-[#33110008] bg-[#ECE4D93D] p-4 pl-6 rounded-lg min-h-14 focus:outline-none"
                  />
                </div>
              )}

              <div className="mt-7 bg-[#DAD2CC1C] flex flex-col md:flex-row justify-center gap-2 px-3 md:px-6 py-4 rounded-[14px]">
                <div className="text-center md:text-left md:w-1/2">
                  <h3 className="text-[#1C1C1C] font-medium leading-none">
                    Rate
                  </h3>
                  <div className="text-5xl md:text-[40px] overflow-auto py-1.5">
                    <span className="text-[#FFD380]">₦</span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                      {formatAmount(selectedRate)}
                    </span>
                  </div>
                </div>

                <div className="text-center md:text-right md:w-1/2">
                  <h3 className="text-[#1C1C1C] font-medium leading-none">
                    What you’ll get
                  </h3>
                  <div className="text-5xl md:text-[40px] py-1.5 overflow-auto">
                    <span className="text-[#FFD380]">₦</span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                      {tab === "crypto"
                        ? formatAmount(nairaAmount)
                        : formatAmount(Number(selectedRate) * Number(amount || 0))}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center md:justify-end">
                <div>
                  <Button href="https://dtunes.onelink.me/kjve/6ym0qags" variant="black">
                    Trade now
                  </Button>
                </div>
              </div>
            </div>

            <LiveRates />
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
