import Activities from "@/components/sections/bills/Activities";
import BillBenefits from "@/components/sections/bills/BillBenefits";
import BillFooter from "@/components/sections/bills/BillFooter";
import BillsRunning from "@/components/sections/bills/BillsRunning";
import Hero from "@/components/sections/bills/Hero";
import PayBills from "@/components/sections/bills/PayBills";
import Faqs from "@/components/sections/home/Faqs";

import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Bills Payment | Pay Utility Bills, Buy Data And Airtime Online - Dtunes",
  description:
    "Pay Utility Bills, Buy Data And Airtime on Dtunes app in minutes while earning rewards.",
  openGraph: {
    title:
      "Bills Payment | Pay Utility Bills, Buy Data And Airtime Online - Dtunes",
    description:
      "Pay Utility Bills, Buy Data And Airtime on Dtunes app in minutes while earning rewards.",
    url: "https://dtunes.ng/services/bills-payment",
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
  },
};

export default function Bills() {
  return (
    <main>
      <Hero />
      <PayBills />
      <BillBenefits />
      <BillsRunning />
      <Activities />
      <Faqs />
      <BillFooter />
    </main>
  );
}
