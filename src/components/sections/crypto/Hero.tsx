import Button from "@/components/global/Button";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[105vh] pb-12 md:pb-0 py-28 relative overflow-hidden bg-[url('/assets/images/crypto-hero-bg-mobile.png')] sm:bg-[url('/assets/images/crypto-hero-bg.png')] bg-cover bg-no-repeat
       sm:bg-center rounded-b-[40px] flex items-end md:items-start"
    >
      <div className="mt-20 max-w-screen-xl mx-auto px-6 w-full relative z-10">
        <div className="text-white text-left">
          <h1 className="text-[32px] md:text-[55px] leading-[118%] md:leading-[54px] tracking-[-0.04em] capitalize">
            Sell your <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
              Crypto for <span className="md:hidden">cash in </span> <br />{" "}
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559] hidden md:inline">
              {" "}
              cash in 2
            </span>
            <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559] max-w-fit pr-1">
              <span className="md:hidden">2</span> minutes
            </p>
          </h1>
          <p className="mt-5 md:mt-8 text-sm md:text-xl max-w-[276px] md:max-w-[356px]">
            Sell Bitcoin, Ethereum, USDT, and more. See your payout instantly,
            and withdraw cash to your bank in minutes—no hidden fees, no delays.
          </p>
          <div className="mt-6 md:mt-9">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="lg">
              Trade Crypto Now
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-black via-black to-black/0 md:hidden"></div>
    </section>
  );
};

export default Hero;
