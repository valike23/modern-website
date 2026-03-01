const HowToCrypto = ({
  step,
  index,
  isActive,
  onClick,
}: {
  step: { title: string; description: string };
  index: number;
  isActive: boolean;
  onClick: (index: number) => void;
}) => {
  return (
    <div
      className={`p-[1px] rounded-2xl ${
        isActive
          ? "shadow-[13px_10px_9px_0px_#F36F2E1A] bg-gradient-to-r from-[#FF6C24] to-[#FFD380]"
          : "shadow-[-6px_7px_9px_0px_#F36F2E0D] bg-white"
      } transition-all duration-300 ease-in-out`}
    >
      <div className="py-3.5 px-7 text-[#2A1A10] bg-white rounded-2xl">
        <div
          className="flex gap-6 items-center cursor-pointer"
          onClick={() => onClick(index)}
        >
          <div className="w-7 h-7 rounded-full bg-[#D9D9D96E] text-black text-sm flex justify-center items-center">
            {index + 1}
          </div>
          <h3 className="text-xl capitalize">{step.title}</h3>
        </div>

        <div
          className={`grid ${
            isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          } transition-all duration-300 ease-in-out`}
        >
          <div className="overflow-hidden">
            <p className="mt-2.5 text-[15px] leading-5 font-normal">
              {step.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToCrypto;
