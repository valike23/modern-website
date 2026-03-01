"use client";

import Button from "@/components/global/Button";
import { useState, useEffect } from "react";

const Hero = () => {
  const [text, setText] = useState("Swaps");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = 100;
    const duration = 5000;
    const increment = target / (duration / 10);

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev + increment >= target) {
          setTimeout(() => {
            setCount(1);
          }, 3000);
          return target;
        }
        return prev + increment;
      });
    }, 10);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const texts = ["Swaps", "Rewards", "Cashouts"];
    const interval = setInterval(() => {
      setText((prev) => {
        const currentIndex = texts.indexOf(prev);
        const nextIndex = (currentIndex + 1) % texts.length;
        return texts[nextIndex];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-[105vh] pb-12 sm:pb-0 py-28 relative overflow-hidden rounded-b-[40px] flex items-end sm:items-start"
    >
      <video
        className="absolute top-0 left-0 w-full h-full -z-10 object-cover hidden sm:block"
        autoPlay
        muted
        loop
         preload="none"
        playsInline
        poster="https://res.cloudinary.com/dyqxhecge/image/upload/v1764655977/website/home.png"
      >
        <source
          src="https://res.cloudinary.com/tjconnect/video/upload/v1768971992/HERO_GIF_skiult.mp4"
          type="video/mp4"
        />
      </video>

       <video
        className="absolute top-0 left-0 w-full h-full -z-10 object-cover sm:hidden"
        autoPlay
        muted
        loop
         preload="none"
        playsInline
      >
        <source
          src="https://res.cloudinary.com/tjconnect/video/upload/v1768971992/HERO_GIF_skiult.mp4"
          type="video/mp4"
        />
      </video>

      <div className="mt-20 max-w-screen-xl mx-auto px-6 w-full relative z-10">
        <div className="text-white text-left">
          <h1 className="text-5xl sm:text-[96px] leading-[88%] tracking-[-0.04em]">
            Instant
            <br />
            <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559] max-w-fit pt-1 pr-1">
              {text}
            </p>
          </h1>
          <p className="mt-3.5 sm:mt-8 text-sm sm:text-xl max-w-[250px] sm:max-w-[356px]">
            Receive, store, sell crypto and pay bills - all
            in one app with rewards on every trade.
          </p>

          <div className="mt-5 sm:mt-9">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="sm">Use Dtunes</Button>
          </div>
          <div className="mt-7 sm:mt-9 flex items-center gap-5 sm:gap-7">
            <div className="leading-[120%]">
              <div className="text-xl sm:text-[28px] font-medium -mb-1.5 sm:mb-0.5">{Math.floor(count).toLocaleString()}K+</div>
              <span className="text-xs sm:text-xs font-bold opacity-60 md:opacity-100">USERS TRUST US</span>
            </div>
            <div className="leading-[120%]">
              <div className="text-xl sm:text-[28px] font-medium -mb-1.5 sm:mb-0.5">₦2M+ Earned</div>
              <span className="text-xs sm:text-sm font-bold opacity-60 md:opacity-100">IN CASHBACKS MONTHLY</span>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-black via-black to-black/0 sm:hidden"></div> */}
    </section>
  );
};

export default Hero;
