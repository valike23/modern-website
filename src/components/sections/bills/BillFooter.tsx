import Button from "@/components/global/Button";

const BillFooter = () => {
  return (
    <section className="min-h-[95vh] rounded-t-[40px] overflow-hidden flex items-end md:items-center h-full py-16 md:py-24 relative top-11">
      <video
        className="absolute top-0 left-0 w-full h-full -z-10 object-cover"
        autoPlay
        muted
        loop
         preload="none"
        playsInline
      >
        <source
          src="https://res.cloudinary.com/dyqxhecge/video/upload/v1764654724/website/Bill_Payment_Footer_Oveqrs_zh8cqa.webm"
          type="video/webm"
        />
      </video>

      <div className="max-w-screen-xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-[389px]">
          <h2 className="text-[32px] md:text-[64px] leading-[110%] text-white capitalize">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Stay ahead
            </span>{" "}
            <br className="hidden md:block" />
            on bill payments.
          </h2>
          <p className="text-white leading-[117%] mt-5 max-w-[296px]">
            From airtime to electricity, thousands of users trust Dtunes to pay
            their bills in seconds. Use your rewards, skip the stress, and keep
            life running smoothly.
          </p>
          <div className="mt-10">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags">Download The App</Button>
          </div>
        </div>
      </div>

      <div className="absolute w-full h-2/3 md:h-1/2 bottom-0 bg-gradient-to-t to-[#00000000] from-[#000000]"></div>
      <div className="absolute h-full w-1/2 bottom-0 bg-gradient-to-l from-[#00000000] to-[#000000]"></div>
    </section>
  );
};

export default BillFooter;
