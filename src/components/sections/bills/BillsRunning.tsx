const BillsRunning = () => {
  return (
    <section className="max-w-[1064px] mx-auto px-6 pt-10 md:pt-40">
      <div className="flex flex-col md:flex-row justify-between gap-5 md:gap-8">
        <h2 className="text-4xl lg:text-5xl leading-[110%] capitalize">
          Bills that
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            keep life running
          </span>
        </h2>

        <div className="max-w-[430px]">
          <p className="text-[#4D4D4D]">
            Electricity, TV, airtime, and more—settle them all without missing a
            beat. Pay directly with your wallet balance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BillsRunning;
