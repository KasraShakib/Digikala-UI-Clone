import React from 'react';

export default function TopBanner() {
  return (
    <section className="w-full bg-[#f0f0f1] overflow-hidden flex justify-center items-start" dir="rtl">
      <a href="#" className="w-full flex justify-center">
        <img
          src="https://dkstatics-public.digikala.com/digikala-adservice-banners/3b8bdbfb247d2175ed75f4f8c7dd393efe372958_1783802296.gif?x-oss-process=image?x-oss-process=image/format,webp"
          alt="Digikala Top Advertisement"
          className="w-full h-[35px] md:h-[60px] lg:h-[65px] object-cover object-center bg-gray-100"
          loading="lazy"
        />
      </a>
    </section>
  );
}