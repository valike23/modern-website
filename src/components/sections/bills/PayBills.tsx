import Button from "@/components/global/Button";

const PayBills = () => {
  return (
    <section className="max-w-[1064px] mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <h2 className="text-[32px] lg:text-5xl leading-[110%] text-center md:text-left capitalize">
          Pay bills <span className="text-[#FFD380]">without</span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            missing a beat
          </span>
        </h2>

        <div className="max-w-[296px] mx-auto md:mx-0 md:max-w-[430px]">
          <p className="text-[#4D4D4D] text-center md:text-left">
            Bills don’t have to interrupt your flow. From airtime and
            electricity to cable TV, pay what you need in seconds and get on
            with your day.
          </p>
          <div className="mt-6 flex justify-center md:justify-start">
            <Button href="https://dtunes.onelink.me/kjve/6ym0qags" variant="black">Top up now</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PayBills;
