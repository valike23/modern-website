import Button from "@/components/global/Button";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-[105vh] pb-12 md:pb-0 py-28 relative overflow-hidden bg-[url('/assets/images/bills-hero-bg-mobile.png')] sm:bg-[url('/assets/images/bills-hero-bg.png')] bg-cover bg-no-repeat bg-center rounded-b-[40px] flex items-end md:items-start"
    >
      <div className="mt-20 max-w-screen-xl mx-auto px-6 relative z-10 w-full">
        <div className="text-white">
          <h1 className="text-[32px] leading-[108%] md:text-[55px] md:leading-[54px] tracking-[-0.04em] capitalize">
            Pay all your <br />
            essential bills, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
              Faster than a <br className="hidden md:block" />
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
              blink
            </span>
          </h1>
          <p className="mt-6 md:mt-8 text-base max-w-[278px] md:max-w-[356px]">
            Keep your lights on, phones loaded, and TV rolling without leaving
            your couch.
          </p>
          <div className="mt-6 md:mt-9">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" spacing="lg">
              Top-up now
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 w-1/2 bg-gradient-to-l from-[#00000000] to-[#000000]/60 hidden md:block"></div>
    </section>
  );
};

export default Hero;
