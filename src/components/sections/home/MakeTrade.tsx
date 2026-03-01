import Image from "next/image";

const MakeTrade = () => {
  return (
    <section className="bg-cover bg-center min-h-[460px] md:min-h-[95vh] md:rounded-[30px] pt-20 lg:pl-20 lg:pr-14 md:pb-48 text-[#242424] relative md:top-11">
      <div className="max-w-screen-xl mx-auto px-6 min-h-[460px] md:min-h-[95vh] hidden md:flex flex-row justify-between">
        <video
          className="absolute top-0 left-0 w-full h-full -z-10 object-cover"
          autoPlay
           preload="none"
          muted
          loop
          playsInline
        >
          <source
            src="https://res.cloudinary.com/tjconnect/video/upload/v1768971782/FOOTER_GIF_fy5xlr.mp4"
            type="video/mp4"
          />
        </video>
        <div className="text-[32px] leading-[84%] md:text-[64px] md:leading-[54px] md:max-w-[395px] text-center md:text-left">
          Make <br /> your first{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            rewarding{" "}
          </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            trade today
          </span>
        </div>
        <div className="max-w-[275px] mt-auto">
          <p className="leading-[18px] tracking-[-0.04em] text-center md:text-left">
            Earn cashback on your very first exchange and see why thousands of
            users trust Dtunes to trade smarter.
          </p>
          <div className="mt-4 flex gap-2.5 justify-center md:justify-start">
            <a
              href="https://dtunes.onelink.me/kjve/6ym0qags"
              target="_blank"
            >
              <Image
                src="/assets/images/download-app-store.png"
                alt="app-store"
                width={112}
                height={36}
              />
            </a>
            <a
              href="https://dtunes.onelink.me/kjve/6ym0qags"
              target="_blank"
            >
              <Image
                src="/assets/images/download-google-play.png"
                alt="google-play"
                width={112}
                height={36}
              />
            </a>
          </div>
        </div>
      </div>

      <div className="md:hidden bg-[url('/assets/images/patterned-orange-bg.png')] bg-cover bg-center rounded-t-[35px] overflow-hidden pt-20">
        <div className="text-3xl text-center capitalize">
          Make your first{" "}
          <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            rewarding trade{" "}
          </p>
          <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            today
          </p>
        </div>
        <p className="mt-2.5 text-[#363636] text-sm md:text-xl text-center max-w-[310px] mx-auto">
          Earn cashback on your very first exchange and see why thousands of
          users trust Dtunes to trade smarter.
        </p>
        <div className="mt-3.5 flex gap-2.5 justify-center">
          <a
            href="https://dtunes.onelink.me/kjve/6ym0qags"
            target="_blank"
          >
            <Image
              src="/assets/images/download-app-store.png"
              alt="app-store"
              width={112}
              height={36}
            />
          </a>
          <a
            href="https://dtunes.onelink.me/kjve/6ym0qags"
            target="_blank"
          >
            <Image
              src="/assets/images/download-google-play.png"
              alt="google-play"
              width={112}
              height={36}
            />
          </a>
        </div>
        <div className="mt-5">
          <video autoPlay muted loop playsInline>
            <source
              src="https://res.cloudinary.com/tjconnect/video/upload/v1768971782/FOOTER_GIF_fy5xlr.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </section>
  );
};

export default MakeTrade;
