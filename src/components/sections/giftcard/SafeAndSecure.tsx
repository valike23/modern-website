import Icon from "@/components/global/Icon";
import Image from "next/image";

const SafeAndSecure = () => {
  const lists = [
    {
      title: "Failed trade or lost funds? Don’t sweat it.",
      description:
        "If an issue arises, our 24/7 support team resolves it quickly.",
      icon: "support-darker",
    },
    {
      title: "We promise and deliver the best market rates",
      description: "Updated in real time so you always get maximum value.",
      icon: "real-time-darker",
    },
  ];
  return (
    <section>
      <div className="relative">
        <div className="flex flex-col md:flex-row justify-between gap-6 py-16 max-w-screen-xl mx-auto px-6">
          <div className="md:hidden">
            <Image
              src="/assets/images/dtunes-shield.svg"
              className="mx-auto"
              alt="shield"
              width={225}
              height={220}
            />
          </div>
          <div className="text-[#474747] md:w-1/3">
            <h2 className="text-[32px] leading-[110%] md:text-5xl md:leading-[48px] text-center md:text-left">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                Safe? Secure?
              </span>
              <br /> Absolutely!
            </h2>
            <p className="mt-7 text-base sm:text-xl text-center md:text-left">
              Every transaction on Dtunes is backed by bank-grade security—from
              OTP verification to advanced encryption. Your money is safe, and
              your trust is protected.
            </p>
          </div>

          <div className="hidden md:block w-1/3">
            <Image
              src="/assets/images/dtunes-shield.svg"
              className="mx-auto"
              alt="shield"
              width={365}
              height={440}
            />
          </div>

          <div className="md:w-1/3 space-y-5 md:space-y-11">
            {lists.map((item, index) => (
              <div
                key={index}
                className="flex items-center md:items-start gap-5 lg:gap-9 bg-white rounded-[18px] px-3 py-5 md:bg-transparent md:rounded-none md:px-0 md:py-0"
              >
                <div>
                  <Icon name={item.icon} size={20} />
                </div>
                <div className="text-[#474747] w-full">
                  <h3 className="md:text-xl leading-4 lg:text-2xl lg:leading-7 pb-2 lg:pb-3.5 border-b border-[#F1F1F1] md:border-[#FFFFFF5E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[117%] md:text-lg md:leading-5 md:max-w-60">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gradient-to-t from-[#FF7403] via-[#FFD165] to-[#FFFFFF] opacity-15 absolute inset-0 -z-10">
          <Image
            src="/assets/images/perspective-grid-bg-2.svg"
            className="mix-blend-color-dodge"
            layout="fill"
            objectFit="cover"
            alt="bg"
          />
        </div>

        <div className="absolute inset-0"></div>
      </div>
    </section>
  );
};

export default SafeAndSecure;
