"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface CoinParamSyncProps {
  coin: string;
}

export default function CoinParamSync({ coin }: CoinParamSyncProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Map coin names to query param format
    const coinParam = coin === "bitcoin" ? "btc" : coin === "ethereum" ? "eth" : coin;
    
    const currentCoinParam = searchParams.get("coin");
    
    // Only update if coin param is missing or different
    if (currentCoinParam !== coinParam) {
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.set("tab", "crypto");
      newParams.set("coin", coinParam);
      if (!newParams.get("amount")) {
        newParams.set("amount", "100");
      }
      
      // Update URL with query params (not path)
      router.replace(`/rate-calculator?${newParams.toString()}`, { scroll: false });
    }
  }, [coin, router, searchParams]);

  return null; // This component doesn't render anything
}
