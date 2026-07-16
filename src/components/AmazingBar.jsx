import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";

// Import Swiper core styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";

// Utility function to convert English digits to Persian digits programmatically
const toPersianNums = (num) => {
  if (num === undefined || num === null) return "";
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num.toString().replace(/\d/g, (x) => persianDigits[parseInt(x)]);
};

export default function AmazingBar() {
  const [products, setProducts] = useState([
    {
      id: 1,
      title: "ماوس گیمینگ پی های تک مدل RG315 Max Edition",
      img: "https://dkstatics-public.digikala.com/digikala-products/6b1f5b79c9d8a0be5a6b6437bc90a7b6a74be543_1763398466.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۲,۸۳۶,۱۰۰",
      oldPrice: "۳,۵۹۰,۰۰۰",
      discount: "۲۱%",
    },
    {
      id: 2,
      title: "ماوس بی سیم هیسکا مدل HX-MO160",
      img: "https://dkstatics-public.digikala.com/digikala-products/9e97330bcd2983bf2d493fa6efae91d60f637f65_1747465972.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱,۳۹۹,۰۰۰",
      oldPrice: "۱,۹۳۰,۰۰۰",
      discount: "۲۸%",
    },
    {
      id: 3,
      title: "ماوس بی سیم هیسکا مدل HX-MO155",
      img: "https://dkstatics-public.digikala.com/digikala-products/1feb0ee21c0183ae6d3ced30260c0debbfba12f4_1754252301.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱,۷۹۹,۰۰۰",
      oldPrice: "۲,۷۱۹,۰۰۰",
      discount: "۳۴%",
    },
    {
      id: 4,
      title: "بند گردنی موبایل مدل PVC-2",
      img: "https://dkstatics-public.digikala.com/digikala-products/6a6261543437d03a18504bff16334a09eb00de91_1727105197.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۴۹۲,۹۰۰",
      oldPrice: "۵۴۵,۰۰۰",
      discount: "۱۰%",
    },
    {
      id: 5,
      title: "نگهدارنده هدفون مدل 006",
      img: "https://dkstatics-public.digikala.com/digikala-products/39b940245d16108604b6a31210c595f1187a52bb_1782392671.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱,۰۰۴,۵۶۰",
      oldPrice: "۲,۰۰۰,۰۰۰",
      discount: "۵۰%",
    },
    {
      id: 6,
      title: "لپ تاپ 15.6 اینچی لنوو مدل Ideapad 1 15IJL7-Celeron N4500-4GB DDR4 2933MHz-256GB SSD-TN به همراه کیف",
      img: "https://dkstatics-public.digikala.com/digikala-products/0350ee0e80d9f4bf718d8d46ada29ff8c9d34455_1779777573.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۴۴,۱۰۰,۰۰۰",
      oldPrice: "۴۶,۰۰۰,۰۰۰",
      discount: "۴%",
    },
    {
      id: 7,
      title: "لپ‌تاپ 16 اچ‌ پی مدل OmniBook 5 AI af1055cl16-Ultra 5 225U-16GB LDDR5X-1TB SSD-Touch-Backlit-W",
      img: "https://dkstatics-public.digikala.com/digikala-products/f3a45ff488db429124526bbfbaf8a711e17c42b7_1782047723.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱۴۷,۴۹۹,۰۰۰",
      oldPrice: "۱۵۵,۰۰۰,۰۰۰",
      discount: "۵%",
    },
    {
      id: 8,
      title: "لپ تاپ 15.6 اینچی ایسر مدل Aspire Lite AL15-33P-3809-Core 3 N355-8GB DDR5 4800MHz-512GB SSD-IPS",
      img: "https://dkstatics-public.digikala.com/digikala-products/eb6e742d5205670fc038812e91f98b2d7c2db86a_1783847659.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۷۹,۸۹۹,۰۰۰",
      oldPrice: "۸۵,۰۰۰,۰۰۰",
      discount: "۶%",
    },
    {
      id: 9,
      title: "لپ‌تاپ 14 اینچی ایسوس مدل Zenbook 14 OLED UM3406KA-Ryzen Ai 7 350-32GB LPDDR5X-1TB SSD-Touch",
      img: "https://dkstatics-public.digikala.com/digikala-products/6f65e8007bcc5352233713a0a981edd634e92e22_1781439033.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۲۷۵,۹۹۹,۰۰۰",
      oldPrice: "۳۲۰,۰۰۰,۰۰۰",
      discount: "۱۴%",
    },
    {
      id: 10,
      title: "اکشن فیگور مدل کریتوس گاد آو وار ارتفاع 18 سانتی‌متر",
      img: "https://dkstatics-public.digikala.com/digikala-products/82d6c4125480a0d09b8f3bbe0f27a43067f96fb5_1762732144.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۳,۴۹۹,۰۰۰",
      oldPrice: "۴,۴۱۱,۷۰۰",
      discount: "۲۱%",
    },
    {
      id: 11,
      title: "هارد اکسترنال توشیبا مدل Canvio Basics ظرفیت دو ترابایت دارای رابط USB Type-A 3.2",
      img: "https://dkstatics-public.digikala.com/digikala-products/073c58a28c73613545507fe999024a69b569051c_1754244508.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱۶,۸۵۰,۰۰۰",
      oldPrice: "۳۷,۲۲۱,۱۰۰",
      discount: "۵۵%",
    },
    {
      id: 12,
      title: "دستگاه تصفیه کننده آب آکوآ اسپرینگ مدل UF - SF4800 به همراه فیلتر مجموعه 4 عددی",
      img: "https://dkstatics-public.digikala.com/digikala-products/34857858b02e1de3ba8da82fb0add0f09750f198_1606902186.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      price: "۱۴,۳۹۹,۰۰۰",
      oldPrice: "۳۱,۶۰۰,۰۰۰",
      discount: "۵۴%",
    }
  ]);

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(24, 0, 0, 0);

      const difference = target - now;
      let tempTime = { hours: 0, minutes: 0, seconds: 0 };

      if (difference > 0) {
        tempTime = {
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      setTimeLeft(tempTime);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimeBlock = (timeUnit) => {
    const padded = timeUnit.toString().padStart(2, "0");
    return toPersianNums(padded);
  };

  return (
    <section className="w-full px-0 sm:px-4 my-6" dir="rtl">
      {/* Red Container */}
      <div className="w-full max-w-334 mx-auto bg-[#e0324e] sm:rounded-2xl py-3 md:p-5 relative overflow-hidden group">

        {/* ========================================================================= */}
        {/* MOBILE & TABLET HEADER BAR (Hidden on Desktop)                            */}
        {/* ========================================================================= */}
        <div className="flex md:hidden items-center justify-between w-full pb-3 px-3 select-none">
          <div className="flex items-center gap-3">
            <img
              src="https://dkstatics-public.digikala.com/digikala-static/e0c05f5d67bf71be7605ec22cb3ee6be57d43e94_1746354561.svg"
              alt="پیشنهاد شگفت انگیز"
              className="w-24 object-contain"
            />
            <div className="flex items-center gap-1 font-bold text-xs" dir="ltr">
              <span className="w-5 h-5 bg-white rounded flex items-center justify-center text-zinc-800 shadow-xs">
                {formatTimeBlock(timeLeft.hours)}
              </span>
              <span className="text-white animate-pulse">:</span>
              <span className="w-5 h-5 bg-white rounded flex items-center justify-center text-zinc-800 shadow-xs">
                {formatTimeBlock(timeLeft.minutes)}
              </span>
              <span className="text-white animate-pulse">:</span>
              <span className="w-5 h-5 bg-white rounded flex items-center justify-center text-zinc-800 shadow-xs">
                {formatTimeBlock(timeLeft.seconds)}
              </span>
            </div>
          </div>
          <a href="#" className="text-white text-xs font-medium flex items-center gap-0.5 hover:opacity-90">
            همه
            <span className="text-[10px] font-bold font-mono relative top-0.5">{">"}</span>
          </a>
        </div>

        {/* ========================================================================= */}
        {/* DYNAMIC SWIPER CAROUSEL WITH INWARD BUTTONS                               */}
        {/* ========================================================================= */}
        <div className="relative w-full overflow-hidden">
          
          {/* Custom Navigation Buttons: Tucked inside with positive left/right offsets */}
          <button 
            className="custom-prev-btn hidden md:flex absolute top-1/2 -translate-y-1/2 right-3 z-20 w-10 h-10 bg-white border border-neutral-100 rounded-full shadow-lg items-center justify-center text-gray-700 cursor-pointer transition-all duration-300 active:scale-95 disabled:opacity-0 disabled:pointer-events-none"
            aria-label="Previous slide"
          >
            {/* Right arrow for RTL layout next step navigation */}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button 
            className="custom-next-btn hidden md:flex absolute top-1/2 -translate-y-1/2 left-3 z-20 w-10 h-10 bg-white border border-neutral-100 rounded-full shadow-lg items-center justify-center text-gray-700 cursor-pointer transition-all duration-300 active:scale-95 disabled:opacity-0 disabled:pointer-events-none"
            aria-label="Next slide"
          >
            {/* Left arrow for RTL layout prev step navigation */}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <Swiper
            modules={[FreeMode, Navigation]}
            navigation={{
              nextEl: ".custom-next-btn",
              prevEl: ".custom-prev-btn",
            }}
            freeMode={true}
            slidesPerView="auto"
            spaceBetween={4}
            // 1. We define offset before/after natively inside Swiper
            // 12px (which is the spacing you wanted on mobile sizes)
            slidesOffsetBefore={12} 
            slidesOffsetAfter={12}
            breakpoints={{
              // 2. On larger viewports, we can scale or adjust offsets up if needed
              640: { spaceBetween: 8, slidesOffsetBefore: 16, slidesOffsetAfter: 16 },
              1024: { spaceBetween: 10, slidesOffsetBefore: 0, slidesOffsetAfter: 0 },
            }}
            // 3. Removed general padding-x so the carousel container aligns flush to container edges
            className="w-full overflow-visible"
          >
            {/* ========================================================================= */}
            {/* DESKTOP INTRO SLIDE (Hidden on Mobile & Tablet)                          */}
            {/* ========================================================================= */}
            <SwiperSlide className="!hidden md:!flex !w-[170px] flex-col items-center justify-between py-4 select-none">
              <div className="flex flex-col items-center gap-2 mt-2">
                <img
                  src="https://www.digikala.com/statics/img/svg/specialCarousel/Amazings.svg"
                  alt="شگفت انگیز"
                  className="w-24 object-contain"
                />
                <div className="flex items-center gap-1 text-zinc-800 font-bold mt-2" dir="ltr">
                  <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-sm shadow-xs">
                    {formatTimeBlock(timeLeft.hours)}
                  </span>
                  <span className="text-white text-sm animate-pulse">:</span>
                  <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-sm shadow-xs">
                    {formatTimeBlock(timeLeft.minutes)}
                  </span>
                  <span className="text-white text-sm animate-pulse">:</span>
                  <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-sm shadow-xs">
                    {formatTimeBlock(timeLeft.seconds)}
                  </span>
                </div>
              </div>

              <img
                src="https://www.digikala.com/statics/img/svg/specialCarousel/Amazing.svg"
                alt="Box Icon"
                className="w-24 opacity-90"
              />

              <a href="#" className="text-white text-sm font-medium flex items-center gap-1 hover:opacity-90">
                مشاهده همه
                <span className="text-xs font-bold font-mono relative top-0.5">{">"}</span>
              </a>
            </SwiperSlide>

            {/* Core Dynamic Content Mapping */}
            {products.map((product, idx) => (
              <SwiperSlide
                key={product.id}
                className={`!w-[160px] md:!w-[185px] !h-auto bg-white p-3 flex flex-col justify-between cursor-pointer select-none transition-all duration-200
                  ${idx === 0 ? "rounded-r-lg" : ""} 
                  md:${idx === 0 ? "rounded-r-xl" : ""} 
                  ${idx === products.length - 1 ? "rounded-l-none" : "border-l border-gray-100"}
                `}
              >
                <div className="w-full flex flex-col">
                  <div className="w-full aspect-square flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <h3 className="text-[11px] md:text-xs text-gray-700 leading-5 line-clamp-2 mt-2 font-normal h-10">
                    {product.title}
                  </h3>
                </div>

                <div className="w-full flex flex-col items-stretch mt-3 gap-1">
                  <div className="w-full flex items-center justify-between">
                    <span className="bg-[#e0324e] text-white text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full">
                      {toPersianNums(product.discount)}
                    </span>
                    <div className="text-gray-800 text-xs md:text-sm font-bold flex items-center gap-0.5">
                      <span>{toPersianNums(product.price)}</span>
                      <span className="text-[10px] font-normal text-gray-500">تومان</span>
                    </div>
                  </div>
                  <div className="w-full text-left pl-7 text-[10px] md:text-xs text-gray-400 line-through decoration-gray-400/70">
                    {toPersianNums(product.oldPrice)}
                  </div>
                </div>
              </SwiperSlide>
            ))}

            {/* Last Slide: Dynamic Action Terminal Card Link ("Show All") */}
            <SwiperSlide className="!w-[140px] md:!w-[160px] !h-auto self-stretch bg-white rounded-l-xl cursor-pointer group/card">
              <div className="w-full h-full min-h-full flex flex-col items-center justify-center text-center gap-4 p-4">
                <div className="w-14 h-14 rounded-full border-2 border-[#1976d2] flex items-center justify-center text-[#1976d2] transition-colors duration-200 group-hover/card:bg-blue-50/50 shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </div>
                <span className="text-xs md:text-sm text-[#3f4064] font-medium select-none">
                  مشاهده همه
                </span>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}