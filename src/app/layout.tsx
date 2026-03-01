import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google'
import "./globals.css";
import TheFooter from "@/components/layouts/TheFooter";
import TheNavbar from "@/components/layouts/TheNavbar";
import LenisProvider from "../providers/LenisProvider";
import DevToolsBlocker from "@/components/global/DevToolsBlocker";
import MarketTicker from "@/components/global/MarketTicker";

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dtunes.ng"),
  title: "Dtunes | Turn Crypto Into Spendable Money in Nigeria",
  description:
    "Convert BTC, ETH, USDT to Naira at transparent rates. Pay bills, buy airtime, shop instantly. Nigeria's settlement layer for digital assets.",
  keywords:
    "Crypto exchange platform, trade crypto, swap crypto, Nigeria",
  openGraph: {
    title: "Dtunes | Turn Crypto Into Spendable Money in Nigeria",
    description:
      "Convert BTC, ETH, USDT to Naira at transparent rates. Pay bills, buy airtime, shop instantly. Nigeria's settlement layer for digital assets",
    url: "https://dtunes.ng/",
    siteName: "Dtunes",
    images: [
      {
        url: "https://dtunes.ng/blog/wp-content/uploads/2025/05/Dtunes-2.0.png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  other: {
    "google-site-verification": "FSVrcdvEnuy7OVthyGauGzZA4k-ww2yRVGjLVFEw_E4",
    "msvalidate.01": "006B0EC4F9FC6D29FAB7AD7A0D1CE4F4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "rkf1bflh0o");
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Corporation",
                  name: "Dtunes",
                  alternateName: "Crand Technology",
                  url: "https://dtunes.ng",
                  logo: "https://dtunes.ng/blog/wp-content/uploads/2022/03/dtunes-logo.e435e4b.webp",
                  sameAs: [
                    "https://web.facebook.com/dtunesdigital",
                    "https://twitter.com/Dtunesapp",
                    "https://www.instagram.com/dtunes.ng/",
                    "https://www.youtube.com/@dtunesdigitals5791",
                    "https://dtunes.ng",
                  ],
                },
                {
                  "@type": "LocalBusiness",
                  name: "Dtunes",
                  image:
                    "https://dtunes.ng/blog/wp-content/uploads/2023/01/e-code-blogArtboard-1-copy.jpg",
                  url: "https://dtunes.ng",
                  telephone: "+234 811 3372 579",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Lekki",
                    addressLocality: "Lagos",
                    postalCode: "101233",
                    addressCountry: "NG",
                  },
                  openingHoursSpecification: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ],
                    opens: "00:00",
                    closes: "23:59",
                  },
                  sameAs: [
                    "https://web.facebook.com/dtunesdigital",
                    "https://twitter.com/Dtunesapp",
                    "https://www.instagram.com/dtunes.ng/",
                    "https://www.youtube.com/@dtunesdigitals5791",
                    "https://dtunes.ng",
                  ],
                },
                {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "Home",
                      item: "https://dtunes.ng/",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "Crypto Trading",
                      item: "https://dtunes.ng/services/crypto-trading",
                    },
                  
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: "Bill Payments",
                      item: "https://dtunes.ng/services/bills-payment",
                    },
                    {
                      "@type": "ListItem",
                      position: 4,
                      name: "Rate Calculator",
                      item: "https://dtunes.ng/rate-calculator",
                    },
                    {
                      "@type": "ListItem",
                      position: 5,
                      name: "Help Center",
                      item: "https://dtunes.ng/help-center",
                    },
                    {
                      "@type": "ListItem",
                      position: 6,
                      name: "Blog",
                      item: "https://dtunes.ng/blog",
                    },
                    {
                      "@type": "ListItem",
                      position: 7,
                      name: "About Us",
                      item: "https://dtunes.ng/about",
                    },
                  ],
                },
                {
                  "@type": "WebSite",
                  name: "Dtunes",
                  url: "https://dtunes.ng",
                  potentialAction: {
                    "@type": "SearchAction",
                    target: "https://dtunes.ng/blog/?s={search_term_string}",
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body>
        <DevToolsBlocker />
        <LenisProvider>
          <TheNavbar />
          {children}
          <TheFooter />
          <MarketTicker />
        </LenisProvider>
        <GoogleTagManager gtmId="GTM-T6L58DG" />
      </body>
    </html>
  );
}
