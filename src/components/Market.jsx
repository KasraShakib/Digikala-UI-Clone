// src/components/Market.jsx
import React from 'react';

const marketData = {
  marketHref: "/incredible-offers/?utm_source=digikala-web&utm_medium=home-amazing-banner",
  marketPattern: "https://www.digikala.com/statics/img/svg/typography/freshPattern.svg",
  marketBadge: "https://www.digikala.com/statics/img/png/amazing/fresh.png",
  marketLogo: "https://www.digikala.com/statics/img/svg/amazing/fresh-incredible-offer.svg",
  marketDiscountText: "تا ۵۵٪ تخفیف",
  marketTotalText: "بیش از ۶۰ کالا",
  marketProducts: [
    {
      id: 1,
      title: "فویل کوالا مدل 001 رول 10 متری",
      link: "/product/dkp-21762561/",
      discount: "۵۵٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/e2b70c05aa20cad28ee7424932173edcecae052c_1778008106.jpg"
    },
    {
      id: 2,
      title: "لوبیا چیتی گلزار - 900 گرم",
      link: "/product/dkp-19100723/",
      discount: "۵۰٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/5b0864ff074cf4028807bc31295feb3f913ebadb_1745929653.jpg"
    },
    {
      id: 3,
      title: "عدس گلزار - 900 گرم ",
      link: "/product/dkp-2991633/",
      discount: "۵۰٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/caa103e8a9f6cd022ddb8f469bef53c8f0786a49_1745929515.jpg"
    },
    {
      id: 4,
      title: "کیسه فریزر آیری پلاست مدل آسان مصرف بسته 200 عددی",
      link: "/product/dkp-19726690/",
      discount: "۴۵٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/2249188859f085ad1ce5bba48b370ca66079dc38_1751883594.jpg"
    },
    {
      id: 5,
      title: "سس فلفل قرمز تند گلوریا - 500 گرم",
      link: "/product/dkp-9193443/",
      discount: "۳۵٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/753d6fcbe0f738fdf1b4280fcc78d328f67d558c_1660483450.jpg"
    },
    {
      id: 6,
      title: "نوشابه آلبالو گازدار ویمتو - 330 میلی لیتر بسته 6 عددی",
      link: "/product/dkp-3239405/",
      discount: "۳۵٪",
      image: "https://dkstatics-public.digikala.com/digikala-products/eddf5b8ee539f1ccf289c117703309f1aaf6ddc4_1623835185.jpg"
    }
  ]
};

export default function Market() {
  const { 
    marketHref, 
    marketPattern, 
    marketBadge, 
    marketLogo, 
    marketDiscountText, 
    marketTotalText, 
    marketProducts 
  } = marketData;

  return (
    /* FIXED: Changed 'min-h-screen' to 'h-auto py-2' to prevent layout stretch */
    <div className="w-full h-auto bg-white py-2 px-4 md:px-8" dir="rtl">
      
      <section className="max-w-334 mx-auto w-full">
        <a 
          href={marketHref}
          target="_blank" 
          rel="noopener noreferrer"
          className="relative overflow-hidden bg-neutral-100 w-full flex flex-col lg:flex-row justify-between rounded-2xl lg:items-center px-5 lg:px-10 pt-4 pb-3 shadow-sm border border-gray-100 transition-all hover:shadow-md"
        >
          {/* Background Layer */}
          <div 
            className="absolute inset-0 z-0 opacity-40 pointer-events-none" 
            style={{ 
              backgroundImage: `url(${marketPattern})`, 
              backgroundPosition: 'left center', 
              backgroundRepeat: 'no-repeat' 
            }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neutral-200/20 via-transparent to-transparent z-0 pointer-events-none" />

          {/* Market Identity */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center z-1 shrink-0 gap-4 lg:gap-6">
            <div className="flex items-center gap-3">
              <div style={{ width: '66px', height: '62px' }} className="flex items-center justify-center shrink-0">
                <img 
                  className="w-full h-full object-contain" 
                  src={marketBadge} 
                  alt="Market Badge" 
                />
              </div>
              <div style={{ width: '250px', height: '28px' }} className="shrink-0">
                <img 
                  className="w-full h-full object-contain" 
                  src={marketLogo} 
                  alt="Market Logo" 
                />
              </div>
            </div>
            
            <div className="inline-flex items-center justify-center bg-[#029A49] rounded-full px-4 py-1.5 self-start lg:self-auto">
              <p className="text-sm font-bold text-white whitespace-nowrap">
                {marketDiscountText}
              </p>
            </div>
          </div>

          {/* Market Products & Actions Container */}
          <div className="flex items-center justify-between lg:justify-end mt-5 lg:mt-0 gap-4 z-1 w-full lg:w-auto min-w-0">
            
            {/* Products Row */}
            <div 
              className="flex items-center gap-2 overflow-x-auto py-1 pr-1 w-full lg:w-auto scroll-smooth snap-x touch-pan-x scrollbar-none"
              style={{
                msOverflowStyle: 'none',  /* IE/Edge */
                scrollbarWidth: 'none',   /* Firefox */
              }}
            >
              {marketProducts.map((marketItem) => (
                <div 
                  key={marketItem.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    window.open(marketItem.link, '_blank', 'noopener,noreferrer');
                  }}
                  className="relative bg-white rounded-full flex items-center justify-center p-1.5 cursor-pointer shadow-sm hover:scale-105 transition-transform shrink-0 snap-center"
                  style={{ width: '68px', height: '68px' }}
                  title={marketItem.title}
                >
                  <div className="w-full h-full overflow-hidden rounded-full border border-gray-50">
                    <img 
                      className="w-full h-full object-contain" 
                      src={marketItem.image} 
                      alt={marketItem.title} 
                    />
                  </div>
                  <div className="absolute right-0 bottom-0 bg-red-500 text-white font-bold text-[11px] px-1.5 rounded-full z-1 border border-white">
                    <span>{marketItem.discount}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Market Trigger */}
            <div className="bg-white py-2.5 px-4 rounded-xl text-xs font-bold text-neutral-800 flex items-center justify-center shrink-0 border border-neutral-200 hover:bg-neutral-50 transition-colors">
              <span className="hidden lg:inline whitespace-nowrap ml-2 cursor-pointer">
                {marketTotalText}
              </span>
              <div className="flex items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2.5} 
                  stroke="currentColor" 
                  className="w-4 h-4"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </div>
            </div>

          </div>
        </a>
      </section>

    </div>
  );
}