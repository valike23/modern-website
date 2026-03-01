import AboutAnimation from "@/components/sections/about/AboutAnimation";
import AboutFooter from "@/components/sections/about/AboutFooter";
import Different from "@/components/sections/about/Different";
import Hero from "@/components/sections/about/Hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Dtunes",
  description:
    "Dtunes takes the mess out of trading, the stress out of payments, and the guesswork out of crypto—so you get what you need when you need it",
  openGraph: {
    title: "About Us - Dtunes",
    description:
      "Dtunes takes the mess out of trading, the stress out of payments, and the guesswork out of crypto—so you get what you need when you need it",
    url: "https://dtunes.ng/about",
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

export default function About() {
  return (
    <main>
      <Hero />
      <AboutAnimation />
      <Different />
      <AboutFooter />
    </main>
  );
}
