"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const NewsletterSection = () => {
  const params = useSearchParams();
  const [email, setEmail] = useState("");

  const selectedCoin = useMemo(() => {
    const coin = params.get("coin");
    return coin ? coin.toLowerCase() : null;
  }, [params]);

  // Only render when a coin is selected
  if (!selectedCoin) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder - no API wiring yet
    console.log("Newsletter subscription:", email);
  };

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          {/* Left: Heading */}
          <div className="flex-shrink-0">
            <h2 
              className="text-[48px] leading-[84%] tracking-[-4%] font-normal"
              style={{ fontFamily: "'Jeko', sans-serif" }}
            >
              Need daily <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFC272]">
                market updates?
              </span>
            </h2>
          </div>

          {/* Right: Email Input + Button */}
          <div className="flex-1 md:flex-shrink-0 md:max-w-md">
            <form onSubmit={handleSubmit} className="relative rounded-full border border-[#FFC272] bg-[#FFFDFB] overflow-hidden">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email Address"
                className="w-full px-5 md:px-6 py-3 md:py-4 pr-28 md:pr-32 bg-transparent text-sm md:text-base text-[#1C1C1C] placeholder:text-[#A0A0A0] focus:outline-none border-0"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 md:px-8 py-2 md:py-2.5 bg-[#1C1C1C] text-white rounded-full text-sm md:text-base font-medium hover:bg-[#2C2C2C] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;

