import Button from "@/components/global/Button";
import Faq from "@/components/widgets/Faq";
import Image from "next/image";
import Link from "next/link";

const Faqs = () => {
  return (
    <section className="py-9 bg-white overflow-hidden md:px-6">
      <div className="max-w-screen-xl mx-auto py-20 relative bg-[#FBFBFB] md:rounded-[66px]">
        <div className="max-w-[976px] mx-auto px-6">
          <h2 className="text-[28px] leading-[110%] sm:text-3xl md:text-5xl text-[#242424] relative z-10 capitalize">
            Frequently
            <p className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
              <span className="text-[#242424]">asked</span> questions
            </p>
          </h2>
          <div className="mt-8 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative z-50">
            <div className="flex flex-col gap-4 w-full">
              <Faq
                question="What services does Dtunes offer?"
                answer={
                  <>
                    Dtunes allows you sell  hold & trade
                    cryptocurrency for cash, top up airtime and data and pay
                    bills. For detailed guides on how to use specific features
                    in the app, visit our{" "}
                    <Link
                      href="/help-center"
                      className="underline"
                    >
                      Help Centre
                    </Link>
                    .
                  </>
                }
              />
              <Faq
                question="How to create an account on Dtunes?"
                answer="You can download the Dtunes App on Android or iOS. Your account creation process is quick and takes less than a minute.
"
              />
            </div>
            <div className="flex flex-col gap-4 w-full">
              <Faq
                question="How do I contact Dtunes?"
                answer="You can reach Dtunes easily through these channels: email at support@dtunes.ng, phone support at +2348113372579 (available 24/7), or via social media platforms (Facebook, Twitter, Instagram). Additionally, you can use the contact form on our website or use the live chat feature in the app for real-time assistance."
              />
              <Faq
                question="How fast are transactions on Dtunes?"
                answer="Most crypto transactions on Dtunes are processed within 5–10 minutes, while airtime and bill payments are typically instant. If you experience any delays, our customer support team is available 24/7 to assist you."
              />
            </div>
          </div>
          <div className="flex justify-center mt-14">
            <Link href="/help-center">
              <Button variant="black" spacing="lg">
                See more FAQs
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute top-8 -right-6 md:top-12 md:right-40 h-36 w-36 md:h-64 md:w-64">
          <Image
            src="/assets/images/faq-icon.png"
            alt="faq-icon"
            width={390}
            height={390}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF] to-[#FBFAF700]"></div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
