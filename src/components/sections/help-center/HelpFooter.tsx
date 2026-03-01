import Icon from "@/components/global/Icon";
import Image from "next/image";

const HelpFooter = () => {
  return (
    <section className="min-h-[60vh] md:min-h-[95vh] md:bg-[url('/assets/images/help-center-footer-bg.png')] bg-cover bg-no-repeat bg-center rounded-t-[40px] md:py-24 relative top-11">
      <div className="max-w-screen-xl mx-auto md:px-6">
        <div className="md:max-w-[375px] px-6 md:px-0">
          <h2 className="text-[32px] md:text-[64px] leading-[110%] text-black tracking-[-4%] max-w-[300px] md:max-w-none capitalize">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              Can’t find
            </span>{" "}
            <br className="hidden md:block" />
            what you’re looking for?
          </h2>
          <p className="mt-6 md:text-2xl text-[#332B25] leading-[120%] max-w-[190px] md:max-w-[275px] font-semibold">
            We’re here 24/7 to help you out
          </p>

          <div className="mt-8 md:mt-14 flex flex-col gap-3">
            <a
              href="https://dtunes.onelink.me/kjve/6ym0qags"
              target="_blank"
              className="border-2 border-[#FF773442] bg-white rounded-[18px] py-[18px] md:pl-8 px-4 flex items-center justify-between cursor-pointer shadow-[0px_17px_25.7px_0px_#F36F2E1F]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <Icon name="chat" size={10} />
                <p className="text-[#332B25] md:text-xl">Chat with us in app</p>
              </div>
              <Icon name="caret-right-black" size={2} />
            </a>

            <a
              href="https://wa.me/2348113372579"
              target="_blank"
              className="border-2 border-[#FF773442] bg-white rounded-[18px] py-4 md:pl-8 px-4 flex items-center justify-between cursor-pointer shadow-[0px_17px_25.7px_0px_#F36F2E1F]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <Icon name="whatsapp" size={10} />
                <p className="text-[#332B25] md:text-xl tracking-[0%] leading-[109%]">
                  Message us on <br className="sm:hidden md:block" />
                  WhatsApp
                </p>
              </div>
              <Icon name="caret-right-black" size={2} />
            </a>

            <a
              href="mailto:support@dtunes.ng"
              className="border-2 border-[#FF773442] bg-white rounded-[18px] py-[18px] md:pl-8 px-4 flex items-center justify-between cursor-pointer shadow-[0px_17px_25.7px_0px_#F36F2E1F]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <Icon name="email" size={10} />
                <p className="text-[#332B25] md:text-xl">Email Us</p>
              </div>
              <Icon name="caret-right-black" size={2} />
            </a>

            {/* <div className="border-2 border-[#FF773442] bg-white rounded-[18px] py-[18px] md:pl-8 px-4 flex items-center justify-between cursor-pointer shadow-[0px_17px_25.7px_0px_#F36F2E1F]">
              <div className="flex items-center gap-3 md:gap-5">
                <Icon name="tel" size={10} />
                <p className="text-[#332B25] text-xl">Call Us</p>
              </div>
              <Icon name="caret-right-black" size={2} />
            </div> */}
          </div>
        </div>
        <div className="md:hidden">
          <Image
            src="https://res.cloudinary.com/dyqxhecge/image/upload/e_improve,w_300,h_600,c_thumb,g_auto/v1749634944/website/help-section-footer-mobile_c63hfv.png"
            alt=""
            width={800}
            height={800}
          />
        </div>
      </div>
    </section>
  );
};

export default HelpFooter;
