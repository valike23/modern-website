"use client";

import AppLogo from "../AppLogo";
import Image from "next/image";
import Link from "next/link";
import { getAppStoreUrl, handleAppStoreRedirect } from "@/utils/appStoreRedirect";

const TheFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socials = [
    { name: "instagram", link: "https://www.instagram.com/dtunes.ng/" },
    { name: "facebook", link: "https://web.facebook.com/DtunesApp" },
    { name: "youtube", link: "https://www.youtube.com/@dtunesng" },
  ];

  return (
    <footer className="bg-[#050505] relative pt-16 pb-12 md:rounded-t-[46px]">
      <div className="max-w-screen-xl mx-auto px-6 relative">
        {/* Scroll to Top Button - Top right of footer */}
        <button
          onClick={scrollToTop}
          className="absolute top-0 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          aria-label="Scroll to top"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 19V5M5 12L12 5L19 12"
              stroke="#050505"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-8 mb-12">
          {/* 1. Brand / Description Column */}
          <div className="lg:col-span-2">
            <AppLogo />
            <p className="text-white/70 text-sm leading-relaxed mt-3 max-w-md">
            Dtunes is the number one naira app to trade crypto, pay bills and utilities, and top up airtime. Create a free account on Dtunes App and start enjoying these premium benefits.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={getAppStoreUrl()}
                onClick={handleAppStoreRedirect}
                className="inline-block"
              >
                <Image
                  loading="lazy"
                  src="/assets/images/download-app-store-footer.png"
                  alt="Download on App Store"
                  width={118}
                  height={34}
                  className="hover:opacity-80 transition-opacity"
                />
              </a>
              <a
                href={getAppStoreUrl()}
                onClick={handleAppStoreRedirect}
                className="inline-block"
              >
                <Image
                  loading="lazy"
                  src="/assets/images/download-google-play-footer.png"
                  alt="Get it on Google Play"
                  width={118}
                  height={34}
                  className="hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          </div>

          {/* 2. Sell Crypto Column */}
          <div>
            <h5 className="text-white font-bold text-base mb-5">Sell Crypto</h5>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://dtunes.ng/blog/how-to-sell-usdt-in-nigeria-at-high-rate-b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Sell USDT
                </a>
              </li>
              <li>
                <a
                  href="https://dtunes.ng/blog/sell-bitcoin-in-nigeria-at-high-rate-b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Sell Bitcoin
                </a>
              </li>
              <li>
                <a
                  href="https://dtunes.ng/blog/dtunes-sell-ethereum-in-nigeria-at-best-rates/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Sell Ethereum
                </a>
              </li>
              <li>
                <a
                  href="https://dtunes.ng/blog/sell-tron-to-naira/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Sell Tron
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Resources Column */}
          <div>
            <h5 className="text-white font-bold text-base mb-5">Resources</h5>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/help-center"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Help & Support
                </Link>
              </li>
              <li>
                <a
                  href="https://dtunes.ng/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Blogs
                </a>
              </li>
              <li>
                <Link
                  href="/rate-calculator"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Rate calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/help-center"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Legal Column */}
          <div>
            <h5 className="text-white font-bold text-base mb-5">Legal</h5>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/aml-policy"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  AML Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/kyc-policy"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  KYC Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* 5. Contact Us Column */}
          <div>
            <h5 className="text-white font-bold text-base mb-5">Contact us</h5>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href="tel:+2348113372579"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  +234 811 3372 579
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@dtunes.ng"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  support@dtunes.ng
                </a>
              </li>
            </ul>
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <Image
                    loading="lazy"
                    src={`/assets/icons/${social.name}.svg`}
                    alt={social.name}
                    height={20}
                    width={20}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-10 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Image
              loading="lazy"
              src="https://res.cloudinary.com/dyqxhecge/image/upload/v1769642033/v2/compliant_ikmqnd.jpg"
              alt="ndpr-audit"
              width={108}
              height={120}
              className="object-contain"
            />
          </div>
          <div className="text-white/40 text-sm font-medium text-center md:text-right">
            © {new Date().getFullYear()} — CRAND Technologies. All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default TheFooter;
