import Image from "next/image";

const Different = () => {
  return (
    <section className="max-w-screen-lg mx-6 md:mx-auto px-6 py-12 bg-[url('/assets/images/patterned-orange-bg.png')] bg-cover bg-center md:bg-none rounded-[34px] md:rounded-none">
      <div>
        <h2 className="text-3xl leading-[110%] md:text-5xl text-center max-w-[275px] mx-auto md:max-w-none capitalize">
          Here’s what{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            {" "}
            makes us different
          </span>
        </h2>
        <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8">
          <div
            className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(95.08deg, #FF6C24 35.65%, #FFD380 93.73%)",
            }}
          >
            <div className="max-w-64 relative z-20">
              <h3 className="text-white text-2xl md:text-[32px]">
                You Don’t Wait
              </h3>
              <p className="text-white text-sm md:text-lg leading-5 mt-4 max-w-[200px] md:max-w-none">
                Our transactions are done in under 2 minutes with good network
                conditions.
              </p>
            </div>
            <Image
              loading="lazy"
              src="/assets/images/about-us-rocket.png"
              alt="rocket"
              className="absolute bottom-0 -right-5 z-10"
              width={130}
              height={130}
            />

            <div className="absolute inset-0 opacity-10">
              <Image
              loading="lazy"
                src="/assets/images/grid-bg-full.png"
                className="mix-blend-overlay"
                layout="fill"
                objectFit="cover"
                alt="bg"
              />
            </div>
          </div>

          <div
            className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(103.55deg, #1C0F09 33.51%, #FFD380 160.32%)",
            }}
          >
            <div className="max-w-64 relative z-20">
              <h3 className="text-white text-2xl md:text-[32px]">
                No Hidden Fees
              </h3>
              <p className="text-white text-sm md:text-lg leading-5 mt-4 max-w-[190px] md:max-w-none">
                What you see is exactly what you get. Every time!
              </p>
            </div>
            <Image
              loading="lazy"
              src="/assets/images/about-us-wallet.png"
              alt="rocket"
              className="absolute bottom-0 -right-5 z-10"
              width={120}
              height={120}
            />

            {/* <div className="absolute inset-0 opacity-20">
              <Image
                src="/assets/images/grid-bg-full.png"
                className="mix-blend-overlay"
                layout="fill"
                objectFit="cover"
                alt="bg"
              />
            </div> */}
          </div>

          <div
            className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(103.55deg, #1C0F09 33.51%, #FFD380 160.32%)",
            }}
          >
            <div className="max-w-64 relative z-20">
              <h3 className="text-white text-2xl md:text-[32px]">
                Safe As Can Be
              </h3>
              <p className="text-white text-base md:text-lg leading-5 mt-4 max-w-[200px] md:max-w-none">
                With bank-grade encryption your money and data stay secure
              </p>
            </div>
            <Image
              loading="lazy"
              src="/assets/images/about-us-shield.png"
              alt="rocket"
              className="absolute bottom-0 -right-5 z-10"
              width={100}
              height={120}
            />
            {/* 
            <div className="absolute inset-0 opacity-20">
              <Image
                src="/assets/images/grid-bg-full.png"
                className="mix-blend-overlay"
                layout="fill"
                objectFit="cover"
                alt="bg"
              />
            </div> */}
          </div>

          <div
            className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(95.08deg, #FF6C24 35.65%, #FFD380 93.73%)",
            }}
          >
            <div className="max-w-72 relative z-20">
              <h3 className="text-white text-2xl md:text-[32px]">
                Built For Rewards
              </h3>
              <p className="text-white text-sm md:text-lg leading-5 mt-4 max-w-[200px] md:max-w-none">
                From cashback to leaderboard prizes, we make sure you get more
                from every move.
              </p>
            </div>
            <Image
              loading="lazy"
              src="/assets/images/about-us-giftbox.png"
              alt="rocket"
              className="absolute bottom-0 -right-5 z-10"
              width={140}
              height={160}
            />

            <div className="absolute inset-0 opacity-10">
              <Image
              loading="lazy"
                src="/assets/images/grid-bg-full.png"
                className="mix-blend-overlay"
                layout="fill"
                objectFit="cover"
                alt="bg"
              />
            </div>
          </div>

          <div
            className="py-10 px-4 md:px-8 rounded-3xl relative overflow-hidden sm:col-span-2"
            style={{
              background:
                "linear-gradient(103.55deg, #1C0F09 33.51%, #FFD380 160.32%)",
            }}
          >
            <div className="max-w-sm relative z-20">
              <h3 className="text-white text-2xl md:text-[32px]">
                One App For Everything
              </h3>
              <p className="text-white text-sm md:text-lg leading-5 mt-5 max-w-[180px] md:max-w-none">
                Trade your gift cards, sell crypto, pay bills—it’s all here.
              </p>
            </div>
            <Image
              loading="lazy"
              src="/assets/images/about-us-phone.png"
              alt="rocket"
              className="absolute bottom-0 right-1 z-10 hidden md:block"
              width={500}
              height={210}
            />

            <Image
              loading="lazy"
              src="/assets/images/about-us-phone-mobile.png"
              alt="rocket"
              className="absolute bottom-0 right-0 z-10 md:hidden"
              width={200}
              height={190}
            />

            {/* <div className="absolute inset-0 opacity-20">
              <Image
                src="/assets/images/grid-bg-full.png"
                className="mix-blend-overlay"
                layout="fill"
                objectFit="cover"
                alt="bg"
              />
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Different;
