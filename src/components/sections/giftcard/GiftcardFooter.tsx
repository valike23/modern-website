import Button from "@/components/global/Button";
import Image from "next/image";

const YourCardYourCash = () => {
  return (
    <section className="min-h-[95vh] bg-[url('/assets/images/giftcard-footer-bg.png')] bg-cover bg-no-repeat bg-center rounded-t-[40px] relative top-11 pb-16 md:py-48 flex items-end md:items-start">
      <div className="max-w-screen-xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-[258px] md:max-w-sm">
          <div className="text-white text-5xl md:text-[64px] md:leading-[84%] tracking-tighter">
            Your Cards,
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Your Cash
            </span>
          </div>
          <p className="mt-5 mb-10 text-white md:text-lg leading-[117%] tracking-normal">
            Trade fast, earn more repeat. Turn unused gift cards into cash, rack
            up rewards, and groove to payouts faster than ever.
          </p>
          <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="sm">Start trading giftcards</Button>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-2/3 md:h-1/2 bg-gradient-to-t to-[#00000000] from-[#000000]"></div>
      <div className="absolute inset-y-0 w-1/2 bg-gradient-to-l from-[#00000000] to-[#000000]/50 rounded-[40px]"></div>
    </section>
  );
};

export default YourCardYourCash;
