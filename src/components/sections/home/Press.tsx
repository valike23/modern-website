import Image from "next/image";
import React from "react";

const Press = () => {
  const press = [
    {
      name: "business-post",
      link: "https://businesspost.ng/brands-products/the-best-way-to-sell-gift-cards-in-nigeria-for-cash/",
    },
    {
      name: "vanguard",
      link: "https://www.vanguardngr.com/2023/11/bitcoin-to-naira-best-app-to-sell-bitcoin-in-nigeria/",
    },
    {
      name: "nairametrics",
      link: "https://nairametrics.com/2022/01/31/recommended-ways-to-sell-gift-cards-to-avoid-getting-ripped-off/",
    },
    {
      name: "technext",
      link: "https://technext24.com/2025/02/11/best-app-sell-bitcoin-and-crypto-nigeria/",
    },
    {
      name: "daily-trust",
      link: "https://dailytrust.com/avoid-account-closure-sell-crypto-in-nigeria-safely/",
    },
    // {
    //   name: "tech-city",
    //   link: "https://www.techcityng.com/sell-giftcards-for-naira-best-app-to-sell-your-giftcards-this-christmas/",
    // },
    // {
    //   name: "the-guardian",
    //   link: "https://guardian.ng/news/app-to-sell-bitcoin-for-naira-at-best-rate-in-nigeria/",
    // },
  ];
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-9 bg-white">
      <h2 className="text-black text-[10px] md:text-xs text-center">
        PRESS FEATURES
      </h2>
      <div className="mt-3.5 flex gap-6 justify-center items-center flex-wrap">
        {press.map((press, index) => (
          <React.Fragment key={index}>
            <a
              href={press.link}
              target="_blank"
              key={index}
              className="hidden md:block"
            >
              <Image
                src={`/assets/images/${press.name}.png`}
                alt={press.name}
                height={130}
                width={130}
              />
            </a>
            <a
              href={press.link}
              target="_blank"
              key={index}
              className="md:hidden"
            >
              <Image
                src={`/assets/images/${press.name}.png`}
                alt={press.name}
                height={70}
                width={70}
              />
            </a>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default Press;
