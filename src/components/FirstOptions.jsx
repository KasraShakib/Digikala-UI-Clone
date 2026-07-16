import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

// Import essential Swiper styles
import "swiper/css";
import "swiper/css/free-mode";

export default function FirstOption() {
  // Configured placeholder state ready for future JSON-server integration
  const [options, setOptions] = useState([
    {
      id: 1,
      title: "سوپرمارکت فوری",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/856d2daf9782a77d34755204955c745d401582f2_1772457881.png",
    },
    {
      id: 2,
      title: "طلا و نقره دیجیتال",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/57c39ef7e3df9682a1c50da73500c74faadf5eb6_1782816426.png",
    },
    {
      id: 3,
      title: "بفرمایید جام!",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/5f0f2025b869a9f5593dbf6c11cf81a9d383d8aa_1781119902.png",
    },
    {
      id: 4,
      title: "ارسال ۳ ساعته",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/956a46122ac0902eb6804805c28eaad59bba92d2_1779621365.png",
    },
    {
      id: 5,
      title: "1 میلیون تخفیف بیشتر",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/ae21e2324e1f2261bb9cc7feff58fa34b258afc8_1782109141.png",
    },
    {
      id: 6,
      title: "تلویزیون",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/7d5658a9f80b9e9f91977d657d5102b533d770a8_1783749121.png",
    },
    {
      id: 7,
      title: "رویداد‌حضوری بفرمائید‌جام",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/bcfb2f367141fb0e3db4e1a3def0bb987513e678_1769854388.png",
    },
    {
      id: 8,
      title: "کارت‌های کیمدی",
      img: "https://dkstatics-public.digikala.com/digikala-bellatrix/206f9a0627e6c7a2eeaff1a8ff8f0b1d0b8bd88e_1777912419.png",
    },
  ]);

  if (!options || options.length === 0) return null;

  return (
    <section className="w-full py-4 bg-white" dir="rtl">
      <div className="w-full  max-w-334 mx-auto">
        {/* 
          Desktop Presentation: Fully unrolled grid layout matching Digikala web architecture.
          Hidden completely on mobile and tablet platforms.
        */}
        <div className="hidden xl:grid grid-cols-8 gap-4 justify-items-center items-start w-full py-2">
          {options.map((option) => (
            <div
              key={option.id}
              className="flex flex-col items-center justify-center gap-2 text-center cursor-pointer select-none group w-full"
            >
              <div className="w-[52px] h-[52px] lg:w-[64px] lg:h-[64px] rounded-full overflow-hidden transition-transform duration-200 group-hover:-translate-y-1">
                <img
                  src={option.img}
                  alt={option.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="font-normal text-[11px] lg:text-xs text-gray-700 tracking-tight leading-5">
                {option.title}
              </h2>
            </div>
          ))}
        </div>

        {/* 
          Mobile & Tablet Presentation: Dynamic Swiper Carousel with continuous FreeMode swipe layout.
          Hidden completely on large desktop screens.
        */}
        <div className="xl:hidden w-full">
          <Swiper
            modules={[FreeMode]}
            slidesPerView={"auto"} // 👈 This is the magic key
            breakpoints={{
              768: { spaceBetween: 5.5 },
              1024: { spaceBetween: 6 },
              1280: { spaceBetween: 8 },
            }}
            spaceBetween={1}
            freeMode={true}
            className="w-full py-2 [&_.swiper-wrapper]:!ease-out"
          >
            {options.map((option) => (
              <SwiperSlide key={option.id} className="!w-auto">
                <div className="flex flex-col items-center justify-center gap-2 text-center cursor-pointer select-none w-[70px] sm:w-[80px]">
                  <div className="w-[60px] h-[60px] !lg:w-[170px] !lg:h-[170px] rounded-full overflow-hidden">
                    <img
                      src={option.img}
                      alt={option.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h2 className="font-normal text-[10px] sm:text-[11px] text-gray-700 line-clamp-2 leading-4 h-8">
                    {option.title}
                  </h2>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
