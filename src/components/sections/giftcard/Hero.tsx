import Button from "@/components/global/Button";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="min-h-[115vh] overflow-hidden">
      <section
        id="hero"
        className="min-h-[105vh] py-7 md:py-28 relative bg-[url('/assets/images/giftcard-hero-bg.png')] bg-cover bg-no-repeat bg-center rounded-b-[40px] flex"
      >
        <div className="mt-20 max-w-screen-xl mx-auto px-6 w-full relative z-10">
          <div className="text-white text-left">
            <h1 className="text-[32px] leading-[108%] md:text-[55px] md:leading-[54px] tracking-[-0.04em] capitalize">
              The Gift card <br /> trading platform
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                that pays you
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                more
              </span>
            </h1>
            <p className="mt-4 md:mt-8 text-sm md:text-xl max-w-[300px] md:max-w-[356px]">
              Get better rates, earn cash back, and enjoy zero hidden fees with
              payouts to your bank account in under 2 minutes
            </p>
            <div className="mt-6 md:mt-9 items-center gap-5 sm:gap-9">
              <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="lg">Trade Your Giftcard</Button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 -bottom-24 h-3/4 md:h-full -right-16 md:right-0 md:left-1/3">
          <Image
            src="/assets/images/giftcard-hero-image.png"
            alt="cards"
            layout="fill"
            objectFit="cover"
          />
        </div>
        {/* <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-black/0"></div> */}
      </section>
    </div>
  );
};

export default Hero;
