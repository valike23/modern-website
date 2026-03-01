"use client";

import Link from "next/link";
import AppLogo from "../AppLogo";
import Button from "../global/Button";
import Icon from "../global/Icon";
import AppLogoBlack from "../AppLogoBlack";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const TheNavbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedNav, setSelectedNav] = useState("");

  const toggleNav = (name: string, close: boolean) => {
    if (selectedNav === name) {
      setSelectedNav("");
    } else {
      setSelectedNav(name);
    }

    if (close) {
      setShowDropdown(false);
    }
  };

  const navs = [
    {
      name: "Products",
      link: "",
      children: [
        {
          name: "Crypto Trading",
          link: "/services/crypto-trading",
          icon: "crypto-trading",
          color: "#FFC54926",
        },
        // {
        //   name: "Giftcard Trading",
        //   link: "/services/giftcards",
        //   icon: "giftcard-trading",
        //   color: "#FF85493B",
        // },
        {
          name: "Bill Payment",
          link: "/services/bills-payment",
          icon: "bill-payment",
          color: "#FF496826",
        },
      ],
    },
    {
      name: "Resources",
      link: "",
      children: [
        {
          name: "Rate Calculator",
          link: "/rate-calculator",
          icon: "calculator",
          color: "#FFC54926",
        },
        {
          name: "Help Center",
          link: "/help-center",
          icon: "help",
          color: "#498FFF3B",
        },
        {
          name: "Blog",
          link: "https://dtunes.ng/blog",
          icon: "note",
          color: "#49FF4C26",
        },
      ],
    },
   {
  name: "Sell Crypto",
  link: "#",
  children: [
    {
      name: "Sell USDT",
      link: "/rate-calculator?tab=crypto&coin=usdt&amount=100",
      icon: "usdt",
      color: "#26A17B30",
    },
    {
      name: "Sell BTC",
      link: "/rate-calculator?tab=crypto&coin=btc&amount=100",
      icon: "btc",
      color: "#F7931A30",
    },
    {
      name: "Sell ETH",
      link: "/rate-calculator?tab=crypto&coin=eth&amount=100",
      icon: "eth",
      color: "#627EEA30",
    },
    {
      name: "Sell LTC",
      link: "/rate-calculator?tab=crypto&coin=ltc&amount=100",
      icon: "ltc",
      color: "#B8B8B830",
    },
    {
      name: "Sell BCH",
      link: "/rate-calculator?tab=crypto&coin=bch&amount=100",
      icon: "bch",
      color: "#8DC35130",
    },
    {
      name: "Sell TRX",
      link: "/rate-calculator?tab=crypto&coin=trx&amount=100",
      icon: "trx",
      color: "#EB002930",
    },
  ],
},

    { name: "About Us", link: "/about", children: [] },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.scrollY;

        if (scrollPosition > heroBottom) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (
      pathname === "/terms" ||
      pathname === "/aml-policy" ||
      pathname === "/privacy-policy" ||
      pathname === "/kyc-policy" ||
      pathname.includes("/help-center")
    ) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  }, [pathname]);

  return (
    <div className="fixed top-0 z-[9999] w-full">
      <nav
        className={`${
          isScrolled
            ? "bg-white/45"
            : pathname === "/services/crypto-trading"
            ? "bg-black/45"
            : '"bg-white/5"'
        } backdrop-blur-[6.7px]`}
      >
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <Link href="/" onClick={() => setShowDropdown(false)}>
              {isScrolled ? <AppLogoBlack /> : <AppLogo />}
            </Link>

            <ul className="hidden md:flex items-center gap-10 text-lg">
              {navs.map((nav, index) => (
                <li
                  key={index}
                  className={`${
                    isScrolled ? "text-[#1C1C1C]" : "text-[#E6E6E6]"
                  } hover:text-[#FF863E] transition-colors duration-200 ease-in-out relative group`}
                >
                  <Link className="inline-block py-6" href={nav.link}>
                    {nav.name}
                  </Link>

                  {nav.children.length > 0 && (
                    <div className="absolute hidden group-hover:block left-0 w-[216px] bg-white rounded-xl p-2.5 space-y-3 border border-[#0000001A]">
                      {nav.children.map((child, childIndex) => {
                        // Force page refresh for rate calculator links
                        const isRateCalculatorLink = child.link.includes('/rate-calculator');
                        const handleClick = (e: React.MouseEvent) => {
                          if (isRateCalculatorLink) {
                            e.preventDefault();
                            window.location.href = child.link;
                          }
                        };
                        
                        return (
                          <Link
                            key={childIndex}
                            href={child.link}
                            onClick={handleClick}
                            className="rounded-xl hover:bg-gradient-to-r from-[#FF6C24] to-[#FFC272] p-0.5 overflow-hidden block"
                          >
                            <div className="bg-[#F8F8F8] rounded-xl flex items-center gap-4 py-2 px-2.5 text-sm text-[#222222]">
                              <div
                                className="w-9 h-9 rounded-[10px] flex items-center justify-center"
                                style={{ backgroundColor: child.color }}
                              >
                                <Icon name={child.icon} size={6} />
                              </div>
                              {child.name}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <Button
                href="https://dtunes.onelink.me/kjve/6ym0qags"
                variant={isScrolled ? "black" : "primary"}
              >
                Download the App
              </Button>
            </div>

            <div className="flex md:hidden items-center gap-3">
              <div className="md:hidden py-3">
                <Button
                  href="https://dtunes.onelink.me/kjve/6ym0qags"
                  variant={isScrolled ? "black" : "primary"}
                >
                  Download
                </Button>
              </div>

              <div
                className="md:hidden cursor-pointer"
                onClick={() => {
                  setShowDropdown(!showDropdown);
                  setSelectedNav("");
                }}
              >
                {isScrolled ? (
                  <Icon name="menu-black" size={7.5} />
                ) : (
                  <Icon name="menu" size={7.5} />
                )}
              </div>
            </div>
          </div>

          <div
            className={`grid ${
              showDropdown ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            } transition-all duration-500 ease-out`}
          >
            <div className="overflow-hidden">
              {navs.map((nav, index) => (
                <div key={index} className="py-2 text-lg">
                  <Link
                    href={nav.link}
                    scroll={nav.children.length === 0}
                    className={`${
                      isScrolled ? "text-[#1C1C1C]" : "text-[#E6E6E6]"
                    } `}
                    onClick={() =>
                      toggleNav(nav.name, nav.children.length === 0)
                    }
                  >
                    {nav.name}
                  </Link>

                  <div
                    className={`grid ${
                      nav.children.length > 0 && selectedNav === nav.name
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    } transition-all duration-500 ease-out`}
                  >
                    <div className="space-y-2 overflow-hidden">
                      {nav.children.map((child, childIndex) => {
                        // Force page refresh for rate calculator links
                        const isRateCalculatorLink = child.link.includes('/rate-calculator');
                        const handleClick = (e: React.MouseEvent) => {
                          if (isRateCalculatorLink) {
                            e.preventDefault();
                            window.location.href = child.link;
                          }
                          setShowDropdown(false);
                        };
                        
                        return (
                          <Link
                            key={childIndex}
                            href={child.link}
                            onClick={handleClick}
                            className="block rounded-xl hover:bg-gradient-to-r from-[#FF6C24] to-[#FFC272] p-0.5 overflow-hidden"
                          >
                            <div
                              className={`${
                                isScrolled ? "bg-gray-100" : "bg-[#F8F8F8]"
                              } rounded-xl flex items-center gap-4 py-2 px-2.5 text-sm text-[#222222]`}
                            >
                              <div
                                className="w-9 h-9 rounded-[10px] flex items-center justify-center"
                                style={{ backgroundColor: child.color }}
                              >
                                <Icon name={child.icon} size={6} />
                              </div>
                              {child.name}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default TheNavbar;
