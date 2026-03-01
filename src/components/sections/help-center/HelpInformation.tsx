"use client";

import Button from "@/components/global/Button";
import Icon from "@/components/global/Icon";
import { FaqCateogry } from "@/types";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const HelpInformation = () => {
  const [categories, setCategories] = useState<FaqCateogry[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<FaqCateogry | null>(
    null
  );

  const [search, setSearch] = useState("");

  const [faqs, setFaqs] = useState([]);

  const [loading, setLoading] = useState(false);

  const [currentSearched, setCurrentSearched] = useState("");

  const handleSearch = async () => {
    if (search) {
      setLoading(true);
      const response = await fetch(
        `https://dtunes.ng/blog/wp-json/wp/v2/faq?search=${search}`
      );
      const data = await response.json();
      setCurrentSearched(search)
      setSearch("");
      setFaqs(data);
      setSelectedCategory(null);
      setLoading(false);
    }
  };

  const fetchFaqCategories = async () => {
    setLoading(true);
    const response = await fetch(
      "https://dtunes.ng/blog/wp-json/wp/v2/faq_category"
    );
    const data = await response.json();
    setCategories(data);
    setLoading(false);
  };
  const fetchCategoryFaqs = useCallback(async () => {
    if (!selectedCategory) return [];
    setLoading(true);
    const response = await fetch(
      `https://dtunes.ng/blog/wp-json/wp/v2/faq?faq_category=${selectedCategory.id}`
    );
    const data = await response.json();
    setFaqs(data);
    setLoading(false);
  }, [selectedCategory]);

  useEffect(() => {
    fetchFaqCategories();
  }, []);
  useEffect(() => {
    if (selectedCategory) {
      fetchCategoryFaqs();
    }
  }, [selectedCategory, fetchCategoryFaqs]);

  return (
    <section className="relative">
      <div className="absolute -top-64 md:-top-56 inset-x-0 md:max-w-[700px] mx-auto px-6 md:text-center">
        <h1 className="text-[32px] leading-[108%] md:text-5xl md:leading-[84%] tracking-[-4%] text-white max-w-[276px] md:max-w-none">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
            Get Answers{" "}
          </span>
          When <br className="hidden md:block" />
          You Need Them.
        </h1>

        <p className="mt-5 md:mt-7 leading-[120%] tracking-[0%] text-white max-w-[316px] md:max-w-[600px] md:mx-auto">
          Trading gift cards? Selling crypto? Paying bills? Find the information
          you need to make every transaction smooth and secure.
        </p>

        <div
          className="mt-6 sm:mt-10 border-2 border-[#000000]/10 rounded-[20px] bg-white p-3 flex gap-2"
          style={{
            boxShadow: "12px 16px 22px 12px #89250012",
          }}
        >
          <div className="w-full px-4">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              className="w-full h-full focus:outline-none"
            />
          </div>
          <div>
            <Button variant="black" onClick={handleSearch}>
              {loading ? "Searching..." : "Search"}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-16 md:py-24">
        <div>
          {!selectedCategory && faqs.length > 0 && (
            <>
              <div className="text-center md:text-2xl md:mt-24 flex gap-3 justify-center">
                <span
                  className="text-[#0C0C0C]/30 cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(null);
                    setFaqs([]);
                    setCurrentSearched('')
                  }}
                >
                  Home
                </span>{" "}
                <Icon name="caret-right-black" size={2.5} />{" "}
                <span className="text-[#0C0C0C]">
                  Showing results for{" "}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FF6C24] to-[#FFD380]">
                    {currentSearched}
                  </span>
                </span>
              </div>
              <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-[1140px] mx-auto">
                {faqs.map((faq: any, index: number) => (
                  <a
                    href={`https://dtunes.ng/blog/faq/${faq.slug}`}
                    key={faq.id}
                    className={`${
                      index % 2 === 0
                        ? "bg-[#FFFAFC] border-[#F424FF2B]"
                        : "bg-white border-[#FF773442]"
                    } flex items-center gap-5 py-5 px-4 md:px-7 border-2 rounded-[22px] shadow-[0px_17px_25.7px_0px_rgba(243,111,46,0.121)] cursor-pointer`}
                  >
                    <Icon name="notes" size={8} />
                    <h3 className="text-[#332B25] font-bold text-sm leading-[120%] md:text-lg">
                      {faq.title.rendered}
                    </h3>
                  </a>
                ))}
              </div>

              <div className="flex justify-center mt-14">
                <Button variant="black" onClick={() => setFaqs([])}>
                  Go back home
                </Button>
              </div>
            </>
          )}
        </div>

        {selectedCategory ? (
          <>
            <div className="text-center md:text-2xl md:mt-24 flex gap-3 justify-center">
              <span
                className="text-[#0C0C0C]/30 cursor-pointer"
                onClick={() => {
                  setSelectedCategory(null);
                  setFaqs([]);
                }}
              >
                Home
              </span>{" "}
              <Icon name="caret-right-black" size={2.5} />{" "}
              <span className="text-[#0C0C0C]">{selectedCategory.name}</span>
            </div>
            <div className="mt-8 md:mt-16 rounded-[29px] p-10 md:py-11 md:px-14 flex gap-16 items-center bg-[#FFF8F3]">
              {/* <div>
                <Image
                  src={`/assets/images/${category.image}.png`}
                  alt="rocket"
                  width={115}
                  height={115}
                />
              </div> */}
              <div>
                <h2 className="text-[#010101] text-2xl leading-[98%] md:text-[40px]">
                  {selectedCategory.name}
                </h2>
                <p className="md:text-xl text-[#515151] mt-[11px] mb-5 leading-[120%]">
                  {selectedCategory.description}
                </p>
                <span className="text-lg md:text-xl text-[#FF6C24] cursor-pointer">
                  {selectedCategory.count} articles
                </span>
              </div>
            </div>

            <div className="mt-10 md:bg-[#FFF8F3] rounded-[29px] md:py-14 md:px-11 space-y-4">
              {faqs.map((faq: any, index: number) => (
                <a
                  href={`https://dtunes.ng/blog/faq/${faq.slug}`}
                  key={faq.id}
                  className={`${
                    index % 2 === 0
                      ? "bg-[#FFFAFC] border-[#F424FF2B]"
                      : "bg-white border-[#FF773442]"
                  } flex items-center gap-5  py-5 px-4 md:px-11 border-2 rounded-[20px] shadow-[0px_17px_25.7px_0px_rgba(243,111,46,0.121)] cursor-pointer`}
                >
                  <Icon name="notes" size={8} />
                  <h3 className="text-[#332B25] font-bold text-sm leading-[120%] md:text-2xl">
                    {faq.title.rendered}
                  </h3>
                </a>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="text-center md:text-2xl text-[#0C0C0C] md:mt-24">
              All collections
            </div>
            <div className="mt-8 md:mt-16 space-y-9">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-[#FFF8F3]" : "bg-[#FFFCF3]"
                  } rounded-[29px] p-10 md:py-11 md:px-14 flex gap-16 items-center`}
                >
                  {/* <div>
                <Image
                  src={`/assets/images/${category.image}.png`}
                  alt="rocket"
                  width={115}
                  height={115}
                />
              </div> */}
                  <div>
                    <h2 className="text-[#010101] text-2xl leading-[98%] md:text-[40px]">
                      {category.name}
                    </h2>
                    <p className="md:text-xl text-[#515151] mt-[11px] mb-5 leading-[120%]">
                      {category.description}
                    </p>
                    <span
                      className="text-lg md:text-xl text-[#FF6C24] cursor-pointer"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category.count} article{category.count === 1 ? "" : "s"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default HelpInformation;
