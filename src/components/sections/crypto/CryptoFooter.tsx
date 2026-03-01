import Button from "@/components/global/Button";
import Image from "next/image";

const TradeCrypto = () => {
  return (
    <section className="min-h-[95vh] bg-[url('/assets/images/crypto-footer-bg.png')] bg-cover bg-no-repeat bg-[60%] md:bg-center rounded-t-[40px] flex items-end h-full py-24 relative top-11">
      <div className="max-w-screen-xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-[250px] md:max-w-[398px]">
          <h2 className="text-[32px] leading-[102%] sm:text-5xl sm:leading-[84%] text-white capitalize">
            Trade Crypto <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Earn rewards <br />
            </span>
          </h2>
          <p className="sm:text-lg leading-[117%] tracking-normal text-white mt-5">
            Convert your Bitcoin, Ethereum, or USDT to cash and enjoy cashback
            rewards, fast payouts, and the best rates in Nigeria—all in one app
          </p>
          <div className="mt-5">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="lg">Start trading crypto</Button>
          </div>
        </div>
      </div>

      <div className="absolute w-full h-2/3 md:h-1/2 bottom-0 bg-gradient-to-t from-[#000000] to-[#00000000]"></div>
    </section>
  );
};

export default TradeCrypto;
