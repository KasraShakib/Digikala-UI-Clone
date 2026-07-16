import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import essential Swiper feature styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function MainBanner() {
  const [banners, setBanners] = useState([
    {
      id: 1,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/6ac52fdb405c6c19995c68602f7707af78ea8b09_1783941892.jpg?x-oss-process=image/quality,q_95",
      alt: "پروژه آخر هفته - وب"
    },
    {
      id: 2,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/f9448fe00a84aa70f6a71189ebd882f1bff1b589_1784038330.jpg?x-oss-process=image/quality,q_95",
      alt: "پارتنرشیپ-پت"
    },
    {
      id: 3,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/3152a0035c9fbd01d7e5cb9b35f7916b7dcf7873_1782761259.jpg?x-oss-process=image/quality,q_95",
      alt: "ارسال رایگان 3 ساعته"
    },
    {
      id: 4,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/b9a4309565c3d41a2cc22905cf9fa3aaeadd12d8_1782914366.jpg?x-oss-process=image/quality,q_95",
      alt: "پارتنرشیپ-اکتیو"
    },
    {
      id: 5,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/31b0a187b059eaf61e0d7492db1f87d2a7e8f992_1783517113.jpg?x-oss-process=image/quality,q_95",
      alt: "پارتنرشیپ-ساندو"
    },
    {
      id: 6,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/4570edaf23e69b93a7786d08f563aa705d71d648_1782027569.jpg?x-oss-process=image/quality,q_95",
      alt: "پارتنرشیپ آپارات"
    },
    {
      id: 7,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/e8e9f83288652b094b91f1b67f41d041d52ed5f9_1782914467.jpg?x-oss-process=image/quality,q_95",
      alt: "پارتنرشیپ-دوو"
    },
    {
      id: 8,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/4acb07d6bcc02c9859defdbcc8285dc9b430d7ef_1783843171.jpg?x-oss-process=image/quality,q_95",
      alt: "خرید سوپرمارکتی پرتخفیف"
    },
    {
      id: 9,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/6894f91fddea55bb0a9aa047ad69f1b282b6f4d6_1783949468.jpg?x-oss-process=image/quality,q_95",
      alt: "رویداد بفرمائید جام"
    },
    {
      id: 10,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/2f2b87068bfb4eed068b4b14e65554f34634157c_1784039741.jpg?x-oss-process=image/quality,q_95",
      alt: "پیش‌بینی مسابقه"
    },
    {
      id: 11,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/0f65440a062dccf013bec9eccf06b75c8c8b073a_1783526880.jpg?x-oss-process=image/quality,q_95",
      alt: "کارت‌های کیمدی"
    },
    {
      id: 12,
      img: "https://dkstatics-public.digikala.com/digikala-adservice-banners/a374e0c2101db8c2b427a7699f74f7dbca1241d4_1783935193.gif?x-oss-process=image",
      alt: "چک لیست دیجیتال سفر"
    }
  ]);

  if (!banners || banners.length === 0) return null;

  return (
    <section className="overflow-hidden mt-7 w-full relative group" dir="rtl">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        loop={true}
        slidesPerView={1.1}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1.1, spaceBetween: 3 },
          640: { slidesPerView: 1.1, spaceBetween: 3 },
          768: { slidesPerView: 1.1, spaceBetween: 3 },
          1024: { slidesPerView: 1, spaceBetween: 1 }
        }}
        className="w-full aspect-[21/9] sm:aspect-[16/6] md:aspect-[24/7] lg:aspect-[32/10]
          
          /* --- Global Navigation Reset (Hidden on Mobile/Tablet) & Clickability Fix --- */
          [&_.swiper-button-next]:!hidden md:[&_.swiper-button-next]:!flex [&_.swiper-button-next]:!z-20 [&_.swiper-button-next]:pointer-events-auto
          [&_.swiper-button-prev]:!hidden md:[&_.swiper-button-prev]:!flex [&_.swiper-button-prev]:!z-20 [&_.swiper-button-prev]:pointer-events-auto
          
          /* --- Navigation Buttons Layout & Desktop Position (Bottom-Right Corner) --- */
          /* Note: We force left/right positioning explicitly to override default side-placement */
          md:[&_.swiper-button-next]:!top-auto md:[&_.swiper-button-next]:!bottom-4 md:[&_.swiper-button-next]:!left-auto md:[&_.swiper-button-next]:!right-16
          md:[&_.swiper-button-prev]:!top-auto md:[&_.swiper-button-prev]:!bottom-4 md:[&_.swiper-button-prev]:!left-auto md:[&_.swiper-button-prev]:!right-4
          
          /* --- Desktop Navigation Circles Styling --- */
          md:[&_.swiper-button-next]:!w-[30px] md:[&_.swiper-button-next]:p-[5px] md:[&_.swiper-button-next]:!h-[30px] md:[&_.swiper-button-next]:!bg-white/80 md:[&_.swiper-button-next]:!rounded-full md:[&_.swiper-button-next]:!shadow-md md:[&_.swiper-button-next]:!text-gray-800 md:[&_.swiper-button-next]:transition-all md:[&_.swiper-button-next]:duration-200 md:[&_.swiper-button-next]:hover:!bg-white
          md:[&_.swiper-button-prev]:!w-[30px] md:[&_.swiper-button-prev]:p-[5px] md:[&_.swiper-button-prev]:!h-[30px] md:[&_.swiper-button-prev]:!bg-white/80 md:[&_.swiper-button-prev]:!rounded-full md:[&_.swiper-button-prev]:!shadow-md md:[&_.swiper-button-prev]:!text-gray-800 md:[&_.swiper-button-prev]:transition-all md:[&_.swiper-button-prev]:duration-200 md:[&_.swiper-button-prev]:hover:!bg-white
          
          /* --- Smaller Arrow Icons for the Corners --- */
          [&_.swiper-button-next::after]:!text-xs [&_.swiper-button-next::after]:!font-bold
          [&_.swiper-button-prev::after]:!text-xs [&_.swiper-button-prev::after]:!font-bold
          
          /* --- Pagination Layout (Always Bottom Centered) --- */
          [&_.swiper-pagination]:!bottom-4 [&_.swiper-pagination]:!text-center [&_.swiper-pagination]:!pr-0 [&_.swiper-pagination]:!left-0 [&_.swiper-pagination]:!right-0
          
          /* --- Pagination Bullet Overrides --- */
          [&_.swiper-pagination-bullet]:!bg-white/60 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300
          [&_.swiper-pagination-bullet-active]:!bg-white [&_.swiper-pagination-bullet-active]:!w-5 [&_.swiper-pagination-bullet-active]:!rounded-md"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id} className="w-[98%] h-full !m-0.5">
            <a href="#" className="block w-[98%] lg:w-full h-full overflow-hidden">
              <img
                src={banner.img}
                alt={banner.alt || "Banner"}
                className="rounded-[18px] lg:rounded-none w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                loading="eager"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}