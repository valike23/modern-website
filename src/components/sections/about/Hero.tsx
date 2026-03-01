import Button from "@/components/global/Button";
import Image from "next/image";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[105vh] py-16 md:py-28 relative overflow-hidden bg-[url('/assets/images/about-hero-bg.png')] bg-cover bg-no-repeat bg-[20%] xl:bg-center rounded-b-[40px] flex items-end"
    >
      <div className="mt-20 w-full max-w-screen-xl mx-auto px-6 relative z-10">
        <div className="max-w-[630px] ml-auto text-white text-left sm:text-right">
          <h1 className="text-[32px] leading-[110%] md:text-[60px] md:leading-[108%] tracking-[-0.04em]">
            We make digital <br /> asset trading{" "}
            <Image
              loading="lazy"
              src="/assets/images/bitcoin-itunes.png"
              alt="cards"
              className="inline-block"
              width={100}
              height={100}
            />{" "}
            a simple and rewarding experience
          </h1>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-black to-black/0 md:hidden"></div>
    </section>
  );
};

export default Hero;
