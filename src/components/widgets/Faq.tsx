"use client";

import Icon from "@/components/global/Icon";
import { useState } from "react";

const Faq = ({ question, answer }: { question: string; answer: string | React.ReactNode }) => {
  const [isActive, setIsActive] = useState(false);
  return (
    <div
      className={`p-0.5 bg-gradient-to-r from-[#FF6C244D] to-[#FFD3804D] rounded-[10px] h-full ${
        isActive ? "shadow-[0px_6px_16px_0px_#F36F2E7A]" : ""
      } transition-all duration-300 ease-in-out`}
    >
      <div className="flex gap-4 bg-white pt-2.5 pb-1.5 pl-4 md:pl-6 pr-3 md:pr-6 text-base sm:text-lg rounded-[10px] h-full items-center">
        <div className="w-full flex flex-col flex-1 justify-center">
          <div
            className="text-[#2A1A10] cursor-pointer flex items-center"
            onClick={() => setIsActive(!isActive)}
          >
            {question}
          </div>

          <div
            className={`grid ${
              isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            } transition-all duration-300 ease-in-out`}
          >
            <div className="overflow-hidden">
              <p className="text-[#3F3F3F] text-sm mt-2">{answer}</p>
            </div>
          </div>
        </div>

        <div
          className={`flex justify-center items-center flex-shrink-0 w-9 h-9 rounded-full cursor-pointer ${
            isActive
              ? "bg-gradient-to-r from-[#FF6C24] to-[#FFD380]"
              : "bg-white shadow-[0px_5px_16px_0px_#080F340F]"
          }`}
          onClick={() => setIsActive(!isActive)}
        >
          <Icon
            name={isActive ? "caret-down" : "caret-right"}
            size={isActive ? 4 : 2}
          />
        </div>
      </div>
    </div>
  );
};

export default Faq;
