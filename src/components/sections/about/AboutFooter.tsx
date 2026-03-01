"use client";

import Button from "@/components/global/Button";

const AboutFooter = () => {
  return (
    <section className="min-h-[95vh] bg-[url('/assets/images/about-footer-bg.png')] bg-cover bg-no-repeat bg-[20%] md:bg-center py-16 md:py-24 rounded-t-[40px] relative top-11 overflow-hidden flex md:block items-end">
      <div className="max-w-screen-xl mx-auto px-6 w-full flex items-end md:items-start md:justify-end">
        <div className="md:text-right max-w-sm md:max-w-[470px] text-white relative z-10">
          <p className="text-base sm:text-xl leading-[117%] tracking-[-4%] hidden md:block">
            Exchange your cryptocurrency for instant cash faster than the speed
            of thought. Dtunes lets you trade Bitcoin, Ethereum, USDT, and more
            for Naira, pay bills online, and get the best rates in the market.
          </p>
          <h2 className="text-[32px] leading-[110%] md:text-[96px] md:leading-[84%] tracking-[-0.04em] mt-9 capitalize">
            Ready <br className="hidden md:block" />
            to <br className="md:hidden" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              trade <br /> smarter?
            </span>
          </h2>
          <div className="mt-6 flex justify-end">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="lg">
              Trade with Dtunes
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#00000000] to-[#000000]/55 hidden md:block"></div>

      <div className="absolute w-full h-2/3 bottom-0 bg-gradient-to-t from-[#000000] to-[#00000000] md:hidden"></div>
    </section>
  );
};

export default AboutFooter;
