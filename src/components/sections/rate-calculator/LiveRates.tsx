import { useEffect, useState } from "react";

const LiveRates = () => {
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSmall(true);
      setTimeout(() => setSmall(false), 400);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="mt-14 flex justify-center items-center gap-2">
      <div className="w-6 flex justify-center">
        <div
          className={`rounded-full bg-[#F248224D] flex items-center justify-center transition-all duration-300 ease-in-out ${
            small ? "h-4 w-4" : "h-[19px] w-[19px] "
          }`}
        >
          <div className="h-2 w-2 rounded-full bg-[#EF4722]"></div>
        </div>
      </div>
      <p className="text-[#F24822]">Live rates updated every 60 seconds</p>
    </div>
  );
};

export default LiveRates;
