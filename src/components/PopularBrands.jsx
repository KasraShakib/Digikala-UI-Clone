import React, { useRef } from "react";

// 1. Clean extracted data array for easy maintenance
const BRANDS_DATA = [
  { id: 1, name: "پریل", href: "/brand-landing/pril/", img: "https://dkstatics-public.digikala.com/digikala-brands/2c36ceb629598fa31b9b321fcd4e47773bd93ef7_1649498016.png" },
  { id: 2, name: "پرسیل", href: "/brand/persil/", img: "https://dkstatics-public.digikala.com/digikala-brands/7d615272ba7fc5dd708195ae858e2971de86a06f_1649498033.png" },
  { id: 3, name: "چرم مشهد", href: "/brand-landing/mashad-leather/", img: "https://dkstatics-public.digikala.com/digikala-brands/9f5727fd7c13dc4b10c879a1865d77bc1fb333ce_1705308969.jpg" },
  { id: 4, name: "ایکس ویژن", href: "/brand-landing/x-vision/", img: "https://dkstatics-public.digikala.com/digikala-brands/d23e8875d5f7a9735e433f1fd86a1513902efc8b_1604470597.jpg" },
  { id: 5, name: "مدوپد", href: "/brand/modopod/", img: "https://dkstatics-public.digikala.com/digikala-brands/3e0100126c0bccc9cbb02aa6f869eac6c1240027_1607154301.jpg" },
  { id: 6, name: "اوه", href: "/brand-landing/ave/", img: "https://dkstatics-public.digikala.com/digikala-brands/3aa3b23b69f8b1f562701129bc9b12a280ab7320_1697869714.png" },
  { id: 7, name: "سافتلن", href: "/brand-landing/softlan/", img: "https://dkstatics-public.digikala.com/digikala-brands/65162e05909586440af8f4a54aa6f42ee9c5e371_1621322522.png" },
  { id: 8, name: "مای بیبی", href: "/brand/my-baby/", img: "https://dkstatics-public.digikala.com/digikala-brands/4845cc945928ed61c91e20e9db16edf86aee5306_1771843142.png" },
  { id: 9, name: "داو", href: "/brand/dove/", img: "https://dkstatics-public.digikala.com/digikala-brands/dc6899b09e8efdea8d66772115f98d9a58a61a69_1666692914.jpg" },
  { id: 10, name: "مایا ماهک", href: "/brand-landing/maya-maahak/", img: "https://dkstatics-public.digikala.com/digikala-brands/100009587.png" },
  { id: 11, name: "تی سی اچ", href: "/brand-landing/tch/", img: "https://dkstatics-public.digikala.com/digikala-brands/f9e0b349ab0cb79e8a009d39022b8e1ec2573f48_1692540818.jpg" },
  { id: 12, name: "یوروویتال", href: "/brand-landing/eurhi-vital/", img: "https://dkstatics-public.digikala.com/digikala-brands/e44886020b773202d6d431e2fef2f3bd8bd3bc7f_1737817444.jpg" },
  { id: 13, name: "ویتالیر", href: "/brand/vitalayer/", img: "https://dkstatics-public.digikala.com/digikala-brands/efb14accdad9be1b2176aa0317c8bbac43733831_1609325767.png" },
  { id: 14, name: "مای", href: "/brand-landing/my/", img: "https://dkstatics-public.digikala.com/digikala-brands/3972.png" },
  { id: 15, name: "شیائومی", href: "/brand/xiaomi/", img: "https://dkstatics-public.digikala.com/digikala-brands/2994.png" },
  { id: 16, name: "سامسونگ", href: "/brand/samsung/", img: "https://dkstatics-public.digikala.com/digikala-brands/3960.jpg" },
  { id: 17, name: "لافارر", href: "/brand-landing/lafarrerr/", img: "https://dkstatics-public.digikala.com/digikala-brands/1313.png" },
  { id: 18, name: "انکر", href: "/brand-landing/anker/", img: "https://dkstatics-public.digikala.com/digikala-brands/6286.png" },
  { id: 19, name: "درمالیفت", href: "/brand/dermalift/", img: "https://dkstatics-public.digikala.com/digikala-brands/100008301.jpg" },
  { id: 20, name: "اکتیو", href: "/brand/active/", img: "https://dkstatics-public.digikala.com/digikala-brands/87dcb454f4d8df28bd2f8fd902f0f27b5fb1fac4_1666761801.jpg" },
  { id: 21, name: "شون", href: "/brand/schon/", img: "https://dkstatics-public.digikala.com/digikala-brands/bff03daf9cf71a71b7e41b31255ba9e747d1a01f_1644133724.jpg" },
  { id: 22, name: "پرایم", href: "/brand/prime/", img: "https://dkstatics-public.digikala.com/digikala-brands/0af5bb140d34d042a7809e2a9f6488b1c6929559_1720363228.jpg" },
  { id: 23, name: "آمبرلا", href: "/brand/umbrella/", img: "https://dkstatics-public.digikala.com/digikala-brands/100011697.jpg" },
  { id: 24, name: "مهیا پروتئین", href: "/brand/mahya-protein/", img: "https://dkstatics-public.digikala.com/digikala-brands/477ab48bb7261595c02cb0f4c504837e464f00d0_1663485028.jpg" }
];

export default function PopularBrands() {
  const sliderRef = useRef(null);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 400; 
      sliderRef.current.scrollBy({
        left: direction === "next" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div 
      className="hidden lg:block w-full py-6 bg-white border border-neutral-200 rounded-2xl mx-auto select-none max-w-334" 
      dir="rtl"
    >
      {/* Header */}
      <div className="flex justify-center items-center  gap-2 mb-4">
        <svg 
          className="w-6 h-6 fill-amber-400" 
          viewBox="0 0 24 24" 
          aria-hidden="true"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
        <h2 className="text-xl font-bold text-neutral-900">محبوب‌ترین برندها</h2>
      </div>

      {/* Slider Wrapper */}
      <div className="relative group px-12">
        {/* Left Arrow */}
        <button
          onClick={() => handleScroll("next")}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 bg-white border border-neutral-200 shadow-md rounded-full text-neutral-700 hover:bg-neutral-50 transition-colors duration-200"
          aria-label="برندهای بعدی"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Scroll Container */}
        <div
          ref={sliderRef}
          className="flex items-center gap-4 overflow-x-auto scroll-smooth scrollbar-none py-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {BRANDS_DATA.map((brand) => {
            const webpSrc = `${brand.img}?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80/format,webp`;
            const jpegSrc = `${brand.img}?x-oss-process=image/resize,m_lfit,h_160,w_160/quality,q_80`;

            return (
              <a
                key={brand.id}
                href={brand.href}
                className="flex flex-col items-center justify-center shrink-0 w-[130px] p-2 bg-white hover:shadow-sm rounded-xl transition-all duration-300 group/item border border-transparent hover:border-neutral-100"
                title={brand.name}
              >
                <div className="w-[110px] h-[110px] flex items-center justify-center overflow-hidden">
                  <picture>
                    <source type="image/webp" srcSet={webpSrc} />
                    <img
                      src={jpegSrc}
                      alt={brand.name}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </picture>
                </div>
              </a>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => handleScroll("prev")}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 bg-white border border-neutral-200 shadow-md rounded-full text-neutral-700 hover:bg-neutral-50 transition-colors duration-200"
          aria-label="برندهای قبلی"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}