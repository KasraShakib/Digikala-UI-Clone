import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function HotTrends() {
  const [products] = useState([
    {
      id: 1,
      rank: "۱",
      name: "اسپری ضدآفتاب بدون رنگ سادور SPF 50 مدل سبک محافظ UVA ، UVB و +++PA حاوی آبرسان مناسب انواع پوست حجم 150 میلی لیتر",
      link: "/product/dkp-19491391/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/30612a5805f33267e4abf866e42403028464620d_1749476323.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/30612a5805f33267e4abf866e42403028464620d_1749476323.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 2,
      rank: "۲",
      name: "کولر گازی اسپلیت دیواری 12000 دور ثابت هایسنس مدل AS-12HR4SYRCA01",
      link: "/product/dkp-21096390/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/7a0ccacf1433c6916c79dac7c64a6497665ab095_1765794621.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/7a0ccacf1433c6916c79dac7c64a6497665ab095_1765794621.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 3,
      rank: "۳",
      name: "گوشی موبایل سامسونگ مدل Galaxy A57 دو سیم‌کارت ظرفیت 256 گیگابایت و رم 8 گیگابایت - ویتنام",
      link: "/product/dkp-21660239/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/9f7c19aa98b4a63196a55213bc395149e63c094f_1776267138.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/9f7c19aa98b4a63196a55213bc395149e63c094f_1776267138.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 4,
      rank: "۴",
      name: "قرص ویتامین B12 یوروویتال بسته 60 عددی",
      link: "/product/dkp-3554848/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/1b1f912286fb41da2b58ad459309e4a6c582b480_1602664613.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/1b1f912286fb41da2b58ad459309e4a6c582b480_1602664613.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 5,
      rank: "۵",
      name: "پنکه گردنی مدل Cold Compress Neck Fan 2026 ظرفیت 4000 میلی آمپر ساعت",
      link: "/product/dkp-22002502/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/d1dd36a295b208c604b6bbd20eb304b3a92b94d8_1781292970.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/d1dd36a295b208c604b6bbd20eb304b3a92b94d8_1781292970.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 6,
      rank: "۶",
      name: "گوشی موبایل تی سی اچ مدل One دو سیم کارت ظرفیت 64 گیگابایت و رم 4 گیگابایت",
      link: "/product/dkp-20556810/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/eb10f239a9016026247a07d9dd9a9cfe4161f4ce_1762157290.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/eb10f239a9016026247a07d9dd9a9cfe4161f4ce_1762157290.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 7,
      rank: "۷",
      name: "سایبان کولر آبی مپ سیو مدل V1",
      link: "/product/dkp-18921773/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/af02a25e8c1fb6833288f247a953ca1ac75c5037_1745390976.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/af02a25e8c1fb6833288f247a953ca1ac75c5037_1745390976.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 8,
      rank: "۸",
      name: "موتور برق آسترا مدل AST3700",
      link: "/product/dkp-9192254/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/2fd8080117865bd4d1f9bc23ba4a93c941a94a44_1660432659.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/2fd8080117865bd4d1f9bc23ba4a93c941a94a44_1660432659.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 9,
      rank: "۹",
      name: "نمک حمام بایو آکوا مدل توت فرنگی مناسب برای انواع پوست وزن 430 گرم",
      link: "/product/dkp-21438943/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/09f205c09054e50043883488e6c446f57bb447ef_1770808355.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/09f205c09054e50043883488e6c446f57bb447ef_1770808355.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 10,
      rank: "۱۰",
      name: "قلمو کد AB بسته 10 عددی",
      link: "/product/dkp-12146916/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/75fb2b61dd703cfb1f72eafd9acbaf9b728346e7_1690205391.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/75fb2b61dd703cfb1f72eafd9acbaf9b728346e7_1690205391.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 11,
      rank: "۱۱",
      name: "گوشی موبایل ژوبیتر مدل jPhone K10 دو سیم‌کارت ظرفیت 64 گیگابایت و رم 3 گیگابایت",
      link: "/product/dkp-21717889/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/1f6196ef479b4baba9fc50d1222fcb0bdaad16f2_1777295831.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/1f6196ef479b4baba9fc50d1222fcb0bdaad16f2_1777295831.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 12,
      rank: "۱۲",
      name: "کرم ضد آفتاب رنگی ایزدین SPF 50 مدل magic ‌مناسب انواع پوست‌ حجم 50 میلی‌لیتر",
      link: "/product/dkp-15575182/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/94168e9184cc8e2e822642744ae4d19c1ce8a932_1716800119.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/94168e9184cc8e2e822642744ae4d19c1ce8a932_1716800119.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 13,
      rank: "۱۳",
      name: "دستمال کاغذی 250 برگ فول تایم مدل اقتصادی بسته 4 عددی",
      link: "/product/dkp-10698402/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/8b4b7fc5b42a278d7d665e2bcb192da99371ad62_1677585551.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/8b4b7fc5b42a278d7d665e2bcb192da99371ad62_1677585551.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 14,
      rank: "۱۴",
      name: "پنکه رومیزی مدل مینی پنکه بخور دار",
      link: "/product/dkp-13479662/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/a9058295981a7b6dbb7cc7730731e477f331f939_1759851659.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/a9058295981a7b6dbb7cc7730731e477f331f939_1759851659.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 15,
      rank: "۱۵",
      name: "جاروبرقی پارس خزر مدل Turbo 2500WS",
      link: "/product/dkp-2310421/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/53d969214438f8936b2ee5420e4cf39b3eb6ccb2_1754242394.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/53d969214438f8936b2ee5420e4cf39b3eb6ccb2_1754242394.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 16,
      rank: "۱۶",
      name: "ریمل میرادور مدل Fabulous Volume",
      link: "/product/dkp-18134765/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/6680eb032b87cec3195d053c99331c15b162870a_1740128618.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/6680eb032b87cec3195d053c99331c15b162870a_1740128618.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 17,
      rank: "۱۷",
      name: "کولر گازی اسپلیت دیواری 30000 دور ثابت جی پلاس مدل GAC-TF30EL1B",
      link: "/product/dkp-21045817/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/c7b810bd2f5d8bcb5e86908168186eb3dde0cabb_1765274006.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/c7b810bd2f5d8bcb5e86908168186eb3dde0cabb_1765274006.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    },
    {
      id: 18,
      rank: "۱۸",
      name: "ماساژور سر مدل beauty skin",
      link: "/product/dkp-7025653/",
      webp: "https://dkstatics-public.digikala.com/digikala-products/b9572567fc655b1cce76f00776827845c162be72_1636749942.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/format,webp/quality,q_80",
      jpeg: "https://dkstatics-public.digikala.com/digikala-products/b9572567fc655b1cce76f00776827845c162be72_1636749942.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80"
    }
  ]);

  const groupedProducts = [];
  for (let i = 0; i < products.length; i += 3) {
    groupedProducts.push(products.slice(i, i + 3));
  }

  return (
    <div className="w-full flex flex-col justify-center py-4 bg-white lg:rounded-2xl lg:border lg:border-zinc-200 lg:max-w-[1336px] lg:mx-auto lg:mt-6 select-none relative" dir="rtl">
      
      {/* Component Header */}
      <div className="flex justify-between lg:justify-start items-center px-4 lg:px-6 relative mb-4">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 fill-amber-500" viewBox="0 0 24 24">
            <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/>
          </svg>
          <h3 className="text-lg font-bold text-zinc-900">
            داغ‌ترین چند ساعت گذشته
          </h3>
        </div>
      </div>

      {/* Slider Wrapper Container */}
      <div className="w-full px-4 lg:px-6 relative">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".trends-next-btn",
            prevEl: ".trends-prev-btn",
          }}
          slidesPerView="auto"
          spaceBetween={16}
          breakpoints={{
            1024: {
              slidesPerView: 4, 
              spaceBetween: 24,
              slidesPerGroup: 1
            }
          }}
          className="w-full !static"
        >
          {groupedProducts.map((group, index) => (
            <SwiperSlide 
              key={index} 
              className="w-[290px] md:w-[320px] lg:!w-[300px]"
            >
              <div className="flex flex-col gap-4 lg:gap-6 border-l border-zinc-100 last:border-0 pl-4 lg:pl-6 h-full">
                {group.map((item) => (
                  <a
                    key={item.id}
                    href={item.link}
                    className="flex items-center w-full group hover:opacity-90 transition-opacity"
                  >
                    <div className="w-20 h-20 shrink-0 flex items-center justify-center">
                      <picture className="w-full h-full block leading-[0]">
                        <source srcSet={item.webp} type="image/webp" />
                        <img
                          src={item.jpeg}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      </picture>
                    </div>
                    <span className="text-emerald-500 font-black text-2xl mx-3">
                      {item.rank}
                    </span>
                    <div className="grow">
                      <p className="text-xs text-zinc-700 lg:text-zinc-800 font-medium lg:font-bold line-clamp-2 leading-5 pl-1">
                        {item.name}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </SwiperSlide>
          ))}

          {/* 
            Right Navigation Button (Prev in RTL context)
            Moved inside the container (`right-6` instead of negative margins) 
          */}
          <button className="trends-prev-btn absolute right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all duration-200 hidden lg:flex hover:bg-zinc-50 opacity-100 [&.swiper-button-disabled]:invisible [&.swiper-button-disabled]:opacity-0">
            <svg className="w-5 h-5 text-zinc-700 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* 
            Left Navigation Button (Next in RTL context)
            Moved inside the container (`left-6` instead of negative margins) 
          */}
          <button className="trends-next-btn absolute left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white border border-zinc-200 rounded-full flex items-center justify-center shadow-md cursor-pointer transition-all duration-200 hidden lg:flex hover:bg-zinc-50 opacity-100 [&.swiper-button-disabled]:invisible [&.swiper-button-disabled]:opacity-0">
            <svg className="w-5 h-5 text-zinc-700 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </Swiper>
      </div>

    </div>
  );
}