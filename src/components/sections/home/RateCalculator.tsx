import Button from "@/components/global/Button";
import Image from "next/image";
import Link from "next/link";

const RateCalculator = () => {
  return (
    <section>
      <div className="h-12"></div>
      <div
        className="min-h-64 bg-cover bg-center hidden md:block"
        style={{
          backgroundImage: "url(/assets/images/rate-calculator-bg.png)",
        }}
      >
        <div className="max-w-screen-md mx-auto px-6 flex flex-col-reverse md:flex-row md:items-end relative min-h-80 overflow-hidden">
          <div className="pb-12 md:max-w-xs text-center md:text-left">
            <p className="text-5xl text-[#414141] leading-10 mb-7 capitalize">
              See how much you&apos;ll{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                receive
              </span>
            </p>
            <Link href="/rate-calculator">
              <Button spacing="md" variant="black">
                Try Rate Calculator
              </Button>
            </Link>
          </div>
          <div className="md:absolute right-0 -bottom-2/3">
            <Image
              src={"/assets/images/rate-calculator.png"}
              alt="Rate Calculator"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>

      <div className="md:hidden relative h-80 flex flex-col items-center justify-between overflow-hidden">
        <div className="pt-1">
          <p className="text-[32px] text-[#414141] leading-[110%] max-w-[240px] mx-auto text-center capitalize">
            See how much you&apos;ll{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              receive
            </span>
          </p>
        </div>

        <div className="absolute top-14">
          <Image
            src={"/assets/images/rate-calculator.png"}
            alt="Rate Calculator"
            width={550}
            height={550}
          />
        </div>

        <div className="relative z-20 mt-auto">
          <Link href="/rate-calculator">
            <Button spacing="md" variant="black">
              Try Rate Calculator
            </Button>
          </Link>
        </div>

        <div className="absolute bottom-0 inset-x-0 z-10 h-48 bg-gradient-to-b from-[#FFFFFF00] to-[#FFFFFF]"></div>
      </div>
    </section>
  );
};

export default RateCalculator;
