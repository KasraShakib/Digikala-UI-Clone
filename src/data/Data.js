import React, { useState } from "react";

export default function CategorySection() {
  // Complete explicit dataset declared directly in state
  const [showcaseCategories] = useState([
    {
      id: 1,
      title: "لوازم جانبی کنسول بازی",
      subtitle: "بر اساس سلیقه شما",
      viewAllLink: "/personalized-category/gaming-console-accessories/",
      products: [
        {
          id: "p1_1",
          href: "/product/dkp-16845705/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/bb6496d36f5f96ac9be6f8882022272f6f12395b_1727684602.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/bb6496d36f5f96ac9be6f8882022272f6f12395b_1727684602.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "روکش آنالوگ دسته بازی مدل COD13 بسته دو عددی"
        },
        {
          id: "p1_2",
          href: "/product/dkp-7875738/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/a9b600957d7e6bf25f5f73d5ca39a466e462c22d_1644997612.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/a9b600957d7e6bf25f5f73d5ca39a466e462c22d_1644997612.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "روکش آنالوگ دسته بازی مدل R-01 بسته 2 عددی"
        },
        {
          id: "p1_3",
          href: "/product/dkp-1683378/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/688f668cad17dae0ed53c7ffc446627e21600979_1701028363.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/688f668cad17dae0ed53c7ffc446627e21600979_1701028363.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "برچسب تاچ پد کد 1018 مناسب برای دسته بازی PS4"
        },
        {
          id: "p1_4",
          href: "/product/dkp-8567185/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/93c597bf55cac3c45810cf0f3ada1982d697abcb_1653199389.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/93c597bf55cac3c45810cf0f3ada1982d697abcb_1653199389.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "محافظ دسته بازی ایکس باکس سریز s.x مدل Series 0112"
        }
      ]
    },
    {
      id: 2,
      title: "چراغ ریسه ای و نئونی",
      subtitle: "بر اساس سلیقه شما",
      viewAllLink: "/personalized-category/string-and-neon-lights/",
      products: [
        {
          id: "p2_1",
          href: "/product/dkp-14606863/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/5525fe32b969b7878ed3b91ad7ad203abe6467b1_1709282669.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/5525fe32b969b7878ed3b91ad7ad203abe6467b1_1709282669.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "ریسه نئون فلکسی مدل سولو آآ مرکوری کد 12v RGB طول نیم متر"
        },
        {
          id: "p2_2",
          href: "/product/dkp-9688680/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/0eb17dd3c0df4c8ad116e83e178a98d24c183333_1666205698.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/0eb17dd3c0df4c8ad116e83e178a98d24c183333_1666205698.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "ریسه ال ای دی مدل RGB طول 5 متر"
        },
        {
          id: "p2_3",
          href: "/product/dkp-10970572/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/5baea74eea866c169c18f772916d49eb4b2a0355_1680333169.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/5baea74eea866c169c18f772916d49eb4b2a0355_1680333169.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "ریسه ال ای دی مدل کنترل دار طول 5 متر"
        },
        {
          id: "p2_4",
          href: "/product/dkp-15804668/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/6e90f1cd90fdc42a82e8fe201384ac55b620da05_1718381221.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/6e90f1cd90fdc42a82e8fe201384ac55b620da05_1718381221.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "ریسه ال ای دی مدل نواری 16 رنگ پشت چسبدار کد RGB 12v طول 5 متر"
        }
      ]
    },
    {
      id: 3,
      title: "کیف و کاور گوشی",
      subtitle: "بر اساس سلیقه شما",
      viewAllLink: "/personalized-category/cell-phone-pouch-cover/",
      products: [
        {
          id: "p3_1",
          href: "/product/dkp-13262146/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/2c05c66dd4991267ded979d85f172a5efc90f153_1699278970.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/2c05c66dd4991267ded979d85f172a5efc90f153_1699278970.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "کاور مدل Clear Tpu مناسب برای گوشی موبایل اپل iphone X / Xs"
        },
        {
          id: "p3_2",
          href: "/product/dkp-20056680/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/5c7bbc81925eb3d3cb95ca7d7df861583a1e88f8_1754376108.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/5c7bbc81925eb3d3cb95ca7d7df861583a1e88f8_1754376108.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "کاور قاب شهر مدل PRDSIGN مناسب برای گوشی موبایل شیائومی Poco X7 Pro"
        },
        {
          id: "p3_3",
          href: "/product/dkp-21144677/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/3431c3684f9537bbd92785fad61711d833432989_1766558891.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/3431c3684f9537bbd92785fad61711d833432989_1766558891.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "کاور مدل مکسی مناسب برای گوشی موبایل شیائومی POCO X7 PRO"
        },
        {
          id: "p3_4",
          href: "/product/dkp-10846798/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/9c7527d84189d7e6847222d9efaf5c61beb2598d_1678175552.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/9c7527d84189d7e6847222d9efaf5c61beb2598d_1678175552.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "کاور قاب گارد مدل ساده مناسب برای گوشی موبایل اپل iphone x/xs"
        }
      ]
    },
    {
      id: 4,
      title: "بازی های کنسول خانگی",
      subtitle: "بر اساس سلیقه شما",
      viewAllLink: "/personalized-category/home-console-games/",
      products: [
        {
          id: "p4_1",
          href: "/product/dkp-3226200/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/1d96ee80caf5fe46d0e96bc4b6645282e517754e_1597180027.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/1d96ee80caf5fe46d0e96bc4b6645282e517754e_1597180027.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "بازی gears of war مخصوص xbox 360"
        },
        {
          id: "p4_2",
          href: "/product/dkp-3023846/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/fb7edfcdb79168f982d5cec54775bfd2656f4c5d.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/fb7edfcdb79168f982d5cec54775bfd2656f4c5d.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "بازی Medal Of Honor مخصوص XBOX 360"
        },
        {
          id: "p4_3",
          href: "/product/dkp-2828163/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/121173454.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/121173454.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "بازی Medal of Honor مخصوص xbox 360"
        },
        {
          id: "p4_4",
          href: "/product/dkp-2858482/...",
          imageWebp: "https://dkstatics-public.digikala.com/digikala-products/121300282.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80/format,webp",
          imageJpeg: "https://dkstatics-public.digikala.com/digikala-products/121300282.jpg?x-oss-process=image/resize,m_lfit,h_300,w_300/quality,q_80",
          alt: "بازی GEARS OF WAR مخصوص xbox 360"
        }
      ]
    }
  ]);

  return (
    <div 
      className="hidden md:grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 py-6 bg-gray-50 select-none" 
      dir="rtl"
    >
      {showcaseCategories.map((showcase) => (
        <div 
          key={showcase.id} 
          className="flex flex-col bg-white rounded-2xl border border-neutral-200 p-4 shadow-sm"
        >
          {/* Header of Category Box */}
          <div className="flex flex-col mb-3">
            <h3 className="text-sm font-extrabold text-neutral-800 leading-6">
              {showcase.title}
            </h3>
            <span className="text-[11px] text-neutral-500 font-medium">
              {showcase.subtitle}
            </span>
          </div>

          {/* Product Grid inside Category Box (2x2) */}
          <div className="grid grid-cols-2 gap-2 flex-grow mb-4">
            {showcase.products.map((prod) => (
              <a 
                key={prod.id} 
                href={prod.href} 
                className="flex items-center justify-center bg-neutral-50 rounded-lg p-2 group overflow-hidden"
              >
                <div className="w-[84px] h-[84px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <picture className="w-full h-full block leading-[0]">
                    <source srcSet={prod.imageWebp} type="image/webp" />
                    <img
                      src={prod.imageJpeg}
                      alt={prod.alt}
                      loading="lazy"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </picture>
                </div>
              </a>
            ))}
          </div>

          {/* View All Button */}
          <div className="w-full flex justify-center pt-2 border-t border-neutral-100">
            <a 
              href={showcase.viewAllLink} 
              className="text-xs text-cyan-500 font-bold hover:text-cyan-600 transition-colors py-1 px-3 flex items-center gap-1"
            >
              مشاهده همه
              <span className="text-[10px]">←</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}