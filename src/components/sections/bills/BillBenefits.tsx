import Button from "@/components/global/Button";
import Image from "next/image";

const BillBenefits = () => {
  return (
    <section className="max-w-[1074px] mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[url('/assets/images/patterned-orange-bg.png')] bg-cover bg-center rounded-[35px] overflow-hidden pt-6 p-7 lg:pt-12 lg:p-14 pr-0">
          <div>
            <Image
              loading="lazy"
              src="/assets/images/bill-providers.svg"
              alt="bill providers"
              className="w-full hidden md:block"
              height={150}
              width={150}
            />
            <Image
              loading="lazy"
              src="/assets/images/bill-providers-mobile.png"
              alt="bill providers"
              className="w-full md:hidden"
              height={150}
              width={150}
            />
          </div>
          <div className="">
            <h3 className="text-3xl md:text-[40px] leading-[110%] text-[#242424]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                All-In-One
              </span>
              <br />
              Coverage
            </h3>
            <p className="text-[#4D4D4D] text-base lg:text-xl mt-2.5 lg:mt-[15px] pr-8 lg:pr-16">
              From buying airtime and data to paying electricity and DSTV bills,
              Dtunes is the best platform to pay your bills.
            </p>
          </div>
        </div>

        <div className="bg-[url('/assets/images/patterned-blue-bg.png')] bg-cover bg-center rounded-[35px] overflow-hidden pt-5 p-7 pr-8 lg:pt-10 lg:p-14 lg:pr-16">
          <div>
            <Image
              loading="lazy"
              src="/assets/images/animated-stopwatch.svg"
              className="w-24 h-24 md:w-[150px] md:h-[150px]"
              alt="stopwatch"
              height={0}
              width={0}
            />
          </div>
          <div className="mt-9">
            <h3 className="text-3xl md:text-[40px] leading-[110%] text-[#242424]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#167076] to-[#79C6D2]">
                Lightning-Fast
              </span>
              <br />
              Payments
            </h3>
            <p className="text-[#4D4D4D] text-base lg:text-xl mt-2.5 lg:mt-[15px]">
              Pay bills online and complete transactions in under 2 minutes—from
              airtime top-up to utility bills payments.
            </p>
          </div>
        </div>

        <div className="bg-[url('/assets/images/patterned-purple-bg.png')] bg-cover bg-center rounded-[35px] overflow-hidden pt-5 p-7 pr-8 lg:pt-10 lg:p-14 lg:pr-16">
          <div className="-ml-5">
            <Image
              loading="lazy"
              src="/assets/images/purple-ratings.svg"
              className="hidden md:block"
              alt="ratings"
              height={147}
              width={246}
            />
            <Image
              loading="lazy"
              src="/assets/images/purple-ratings-mobile.png"
              className="md:hidden"
              alt="ratings"
              height={84}
              width={201}
            />
          </div>
          <div className="">
            <h3 className="text-3xl md:text-[40px] leading-[110%] text-[#242424]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#604CA2] to-[#DDD4F1]">
                Trusted
              </span>
              <br />
              Platform
            </h3>
            <p className="text-[#4D4D4D] text-base lg:text-xl mt-2.5 lg:mt-[15px]">
              Rated 4.8/5 by users for delivering reliable and secure
              transactions every day.
            </p>
          </div>
        </div>

        <div className="bg-[url('/assets/images/patterned-red-bg.png')] bg-cover bg-center rounded-[35px] overflow-hidden pt-5 p-7 pr-8 lg:pt-10 lg:p-14 lg:pr-16">
          <div className="-ml-5">
            <Image
              loading="lazy"
              src="/assets/images/money-in-box.svg"
              className="hidden md:block"
              alt="money"
              height={150}
              width={150}
            />

            <Image
              loading="lazy"
              src="/assets/images/money-in-box-mobile.png"
              className="md:hidden"
              alt="money"
              height={105}
              width={145}
            />
          </div>
          <div className="">
            <h3 className="text-3xl md:text-[40px] leading-[110%] text-[#242424]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF4D0C] to-[#FFCCBD]">
                Rewards
              </span>
              <br />
              Built In
            </h3>
            <p className="text-[#4D4D4D] text-base lg:text-xl mt-2.5 lg:mt-[15px]">
              Get your cashback rewards straight into your wallet and use it to
              pay bills.
            </p>
          </div>
        </div>

        <div className="border border-gray-100 my-8 md:hidden" />

        <div className="md:col-span-2 bg-[url('/assets/images/patterned-orange-bg.png')] bg-cover bg-center rounded-[35px] overflow-hidden py-11 px-4">
          <div className="max-w-[690px] mx-auto flex flex-col md:flex-row gap-6 items-center md:items-start md:justify-between">
            <div className="text-[#4D4D4D] max-w-[460px] text-center md:text-left">
              <h3 className="text-3xl md:text-5xl leading-[94%] capitalize">
                Don’t{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E34B00] to-[#FFC559]">
                  skip a beat
                </span>
              </h3>
              <p className="mt-2.5 md:text-xl">
                Let Dtunes handle your payments so you can focus on what
                matters.
              </p>
            </div>

            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" variant="black">
              Top up now
            </Button>
          </div>
        </div>

        <div className="border border-gray-100 my-8 md:hidden" />
      </div>
    </section>
  );
};

export default BillBenefits;
