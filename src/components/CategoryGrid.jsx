import React, { useState } from "react";
// Import Swiper React components and required styles
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function CategorySection() {
  // Complete explicit dataset from your HTML
  const [categories] = useState([
    { id: 1, name: "موبایل", link: "https://www.digikala.com/landing/mobile/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/09a98a13c782e12a245930b4515d243b17734a33_1740821989.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/09a98a13c782e12a245930b4515d243b17734a33_1740821989.jpg" },
    { id: 2, name: "لپ تاپ", link: "https://www.digikala.com/landing/laptop/", webp: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-mega-menu/7cf1fed6dac6bdfd1b888db6bf8f443ea680244b_1748692252.jpg" },
    { id: 3, name: "کالای دیجیتال", link: "https://www.digikala.com/main/electronic-devices/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/151ec29bae111afd3b6a0e71cec5c4c26f1c3014_1740821986.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/151ec29bae111afd3b6a0e71cec5c4c26f1c3014_1740821986.jpg" },
    { id: 4, name: "خانه و آشپزخانه", link: "https://www.digikala.com/main/home-and-kitchen/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/8a042388b93c5116604f35092a1fb35f8f0756be_1740821985.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/8a042388b93c5116604f35092a1fb35f8f0756be_1740821985.jpg" },
    { id: 5, name: "لوازم خانگی برقی", link: "https://www.digikala.com/landing/category-home-appliance/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/d825f64f509cd5067a9022528c465e8ca705f60d_1740821988.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/d825f64f509cd5067a9022528c465e8ca705f60d_1740821988.jpg" },
    { id: 6, name: "آرایشی بهداشتی", link: "https://www.digikala.com/main/personal-appliance/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/b196bbdea97f57bfac02dc1666d7401b16ee4bcb_1740821984.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/b196bbdea97f57bfac02dc1666d7401b16ee4bcb_1740821984.jpg" },
    { id: 7, name: "مد و پوشاک", link: "https://www.digikala.com/landing/apparel/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/b3d4eaefebe67ab8d849296ea2e7e113cde8094c_1740821988.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/b3d4eaefebe67ab8d849296ea2e7e113cde8094c_1740821988.jpg" },
    { id: 8, name: "طلا و نقره", link: "https://www.digikala.com/landing/gold/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/78135af4274ad7b7fcdaec7e5912689e5f5db96a_1740821985.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/78135af4274ad7b7fcdaec7e5912689e5f5db96a_1740821985.jpg" },
    { id: 9, name: "خودرو و موتورسیکلت", link: "https://www.digikala.com/main/vehicles-spare-parts/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/03552aa1293fec9f43477814ca62afdacdac18e3_1740821990.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/03552aa1293fec9f43477814ca62afdacdac18e3_1740821990.jpg" },
    { id: 10, name: "ابزار آلات و تجهیزات", link: "https://www.digikala.com/main/vehicles/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/fb6303218362cd2c48b40fef5da89ad33a5c04d7_1740821984.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/fb6303218362cd2c48b40fef5da89ad33a5c04d7_1740821984.jpg" },
    { id: 11, name: "تجهیزات پزشکی و سلامت", link: "https://www.digikala.com/search/category-health-care/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/deb3f514c62761797eb6a49e1559268b8bce3219_1740821984.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/deb3f514c62761797eb6a49e1559268b8bce3219_1740821984.jpg" },
    { id: 12, name: "کتاب، لوازم تحریر و هنر", link: "https://www.digikala.com/main/book-and-media/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/0cdf9c404e509371c3177a334be948a7e500419c_1740821987.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/0cdf9c404e509371c3177a334be948a7e500419c_1740821987.jpg" },
    { id: 13, name: "ورزش و سفر", link: "https://www.digikala.com/main/sport-entertainment/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/4d4582205d0d5045c2bd94c5e910bbb49ae4fd4e_1740821990.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/4d4582205d0d5045c2bd94c5e910bbb49ae4fd4e_1740821990.jpg" },
    { id: 14, name: "کارت هدیه و گیفت کارت", link: "https://www.digikala.com/main/dk-ds-gift-card/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/f35b3eba7de8bf2432fff4f53abfa8cbaa6e71d6_1740821985.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/f35b3eba7de8bf2432fff4f53abfa8cbaa6e71d6_1740821985.jpg" },
    { id: 15, name: "کالای خوراکی و اساسی", link: "https://www.digikala.com/main/food-beverage/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/7adb0cc6edc18a6d04b9ba3bdd424b1bcce47848_1740821986.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/7adb0cc6edc18a6d04b9ba3bdd424b1bcce47848_1740821986.jpg" },
    { id: 16, name: "اسباب بازی، کودک و نوزاد", link: "https://www.digikala.com/main/mother-and-child/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/6f5284dccdb280616bbfe58533ecc483de4639af_1740821987.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/6f5284dccdb280616bbfe58533ecc483de4639af_1740821987.jpg" },
    { id: 17, name: "محصولات بومی و محلی", link: "https://www.digikala.com/main/rural-products/", webp: "https://dkstatics-public.digikala.com/digikala-admin-landing/9a4dfac524f8a865f9f69e38d5434fa69fe63e3b_1740821990.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-admin-landing/9a4dfac524f8a865f9f69e38d5434fa69fe63e3b_1740821990.jpg" },
    { id: 18, name: "پت شاپ", link: "https://www.digikala.com/main/pet/", webp: "https://dkstatics-public.digikala.com/digikala-mega-menu/6f236efd9caae4d1c3177f37c483aa44c3092b6a_1753614680.jpg?x-oss-process=image/format,webp", jpeg: "https://dkstatics-public.digikala.com/digikala-mega-menu/6f236efd9caae4d1c3177f37c483aa44c3092b6a_1753614680.jpg" }
  ]);

  // Split into structural chunks of 2 for stacked columns
  const groupedCategories = [];
  for (let i = 0; i < categories.length; i += 2) {
    groupedCategories.push(categories.slice(i, i + 2));
  }

  return (
    <div className="hidden w-full flex flex-col bg-white items-center lg:max-w-334 lg  lg:mx-auto lg:mt-6 select-none" dir="rtl">
      
      {/* Component Heading */}
      <div className="w-full flex justify-start">
        <div className="mt-5 mx-4 mb-3 flex flex-col gap-0.5">
          <div className="flex items-center">
            <h5 className="text-lg md:text-xl font-bold text-zinc-900 tracking-tight">
              دسته‌بندی‌ها
            </h5>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Slider: Swiper with native scroll behavior */}
      <div className="md:hidden w-full px-4 py-2">
        <Swiper
          slidesPerView="auto"
          spaceBetween={20}
          freeMode={true}
          className="w-full"
        >
          {groupedCategories.map((pair, index) => (
            <SwiperSlide key={index} className="!w-[72px]">
              <div className="flex flex-col items-center gap-5">
                {pair.map((cat) => (
                  <a key={cat.id} href={cat.link} className="flex flex-col items-center w-full group">
                    <div className="w-[72px] h-[72px] flex items-center justify-center">
                      <picture className="w-full h-full block leading-[0]">
                        <source srcSet={cat.webp} type="image/webp" />
                        <img
                          src={cat.jpeg}
                          alt={cat.name}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </picture>
                    </div>
                    <p className="text-[11px] text-zinc-800 text-center font-medium line-clamp-2 h-8 leading-4 mt-1.5 w-full">
                      {cat.name}
                    </p>
                  </a>
                ))}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Layout: Persistent Dashboard Grid */}
      <div className="hidden md:grid w-full grid-cols-6 lg:grid-cols-9 gap-y-8 gap-x-4 px-4 py-4">
        {categories.map((cat) => (
          <a key={cat.id} href={cat.link} className="flex flex-col items-center w-full group">
            <div className="w-[72px] h-[72px] mb-2 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <picture className="w-full h-full block leading-[0]">
                <source srcSet={cat.webp} type="image/webp" />
                <img
                  src={cat.jpeg}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </picture>
            </div>
            <p className="text-[13px] text-zinc-900 text-center font-bold tracking-tight line-clamp-2 h-9 leading-5 px-1">
              {cat.name}
            </p>
          </a>
        ))}
        
      </div>
        
    </div>
    
  );
}