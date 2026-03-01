"use client";

import Icon from "@/components/global/Icon";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect, useState } from "react";
import type { Review } from "@/types";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const colors = ["#966AF5", "#FCA326", "#00A79D"];
  const avatars = ["alex", "favour", "femi", "gideon"];

  const fetchReviews = async () => {
    const response = await fetch(
      process.env.NEXT_PUBLIC_APP_API_URL + "/v1/promo/verified-testimonials"
    );
    const data = await response.json();
    setReviews(data.data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);
  return (
    <section className="py-20 px-6 md:px-0">
      <h2 className="text-[32px] leading-[104%] md:text-5xl md:leading-10 text-[#242424] text-center">
        Loved By{" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
          100,000+
        </span>{" "}
        Customers
      </h2>

      <p className="text-lg md:text-xl leading-[117%] tracking-[0%] max-w-[852px] mx-auto text-center mt-[26px] text-[#666666]">
        Join thousands of Dtunes users to earn cashback, win exciting prizes,
        and get unbeatable rates on crypto and gift cards, plus rewards for
        airtime or bill payments!
      </p>

      <div className="mt-16 relative">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          spaceBetween={16}
          loop={true}
          slidesPerView={1}
          centeredSlides={true}
          grabCursor={true}
          breakpoints={{
            540: {
              slidesPerView: 2,
              centeredSlides: true,
            },
            768: {
              slidesPerView: 3,
              centeredSlides: true,
            },
            1078: {
              slidesPerView: 4,
              centeredSlides: true,
            },
          }}
        >
          {reviews &&
            reviews.length > 0 &&
            reviews.map((review: Review, index: number) => (
              <SwiperSlide key={review.id}>
                <div className="border border-[#D9E0D6] rounded-[30px] p-6 md:py-9 md:px-11">
                  <div className="w-14 h-14 md:w-20 md:h-20 mx-auto relative">
                    <Image
                      src={`/assets/images/users/${
                        avatars[index % avatars.length]
                      }.png`}
                      className="rounded-full overflow-hidden "
                      alt="user"
                      width={100}
                      height={100}
                    />
                    <div
                      className="absolute bottom-0 right-0 w-6 h-6 border-[1.5px] border-white rounded-full flex items-center justify-center"
                      style={{ backgroundColor: colors[index % colors.length] }}
                    >
                      <Icon name="quotes" size={2.5} />
                    </div>
                  </div>

                  <p className="mt-4 text-[#24272D] text-base tracking-[-2%] text-center h-36 overflow-auto">
                    {review.text}
                  </p>

                  <div className="mt-4 text-center">
                    <div
                      className="w-2.5 h-2.5 mx-auto rounded-full"
                      style={{ backgroundColor: colors[index % colors.length] }}
                    />
                    <h3 className="mt-2 text-lg text-[#24272D] leading-6 truncate capitalize">
                      {review.name}
                    </h3>
                    {/* <p className="text-[#6E7175] text-xs leading-6">
                    {review.role}
                  </p> */}
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>

        <div className="absolute hidden sm:block z-10 w-1/5 inset-0 bg-gradient-to-l from-[#FFFFFF00] to-[#FFFFFF]"></div>
        <div className="absolute hidden sm:block z-10 w-1/5 right-0 inset-y-0 bg-gradient-to-r from-[#FFFFFF00] to-[#FFFFFF]"></div>
      </div>
    </section>
  );
};

export default Review;
