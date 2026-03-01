import HelpFooter from "@/components/sections/help-center/HelpFooter";
import HelpInformation from "@/components/sections/help-center/HelpInformation";
import Hero from "@/components/sections/help-center/Hero";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dtunes Help Center ",
  description:
    "Get answers to all your questions on Dtunes and Exchange your digital assets stress free.",
  openGraph: {
    title: "Dtunes Help Center ",
    description:
      "Get answers to all your questions on Dtunes and Exchange your digital assets stress free.",
    url: "https://dtunes.ng/help-center",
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

export default function HelpCenter() {
  return (
    <main>
      <Hero />
      <HelpInformation />
      <HelpFooter />
    </main>
  );
}
