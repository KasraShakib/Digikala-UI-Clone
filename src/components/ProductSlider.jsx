// src/components/ProductSlider.jsx
import React from 'react';

export default function ProductSlider({ data }) {
  if (!data) return null;

  const { title, subtitle, viewAllLink, products = [] } = data;

  return (
    <div className="block md:hidden w-full select-none" dir="rtl">
      
      {/* هدر اسلایدر */}
      <div className="mt-4 mx-4 mb-3 flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-4">
          <h5 className="text-base font-bold text-neutral-900 truncate flex-1 text-right">
            {title}
          </h5>
          <a 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1 text-neutral-700 active:text-neutral-900 shrink-0" 
            href={viewAllLink}
          >
            <span className="text-xs font-semibold">مشاهده همه</span>
            <div className="flex" aria-hidden="false">
              <svg className="w-4 h-4 fill-current text-icon-high-emphasis">
                <use xlinkHref="#chevronLeft"></use>
              </svg>
            </div>
          </a>
        </div>
        {subtitle && (
          <p className="text-[11px] text-neutral-500 truncate text-right">
            {subtitle}
          </p>
        )}
      </div>

      {/* بخش اسکرول محصولات */}
      <div 
        className="flex overflow-x-auto overflow-y-hidden gap-2 w-full px-4 pb-2 scroll-smooth snap-x snap-mandatory [-webkit-overflow-scrolling:touch]"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          div::-webkit-scrollbar {
            display: none !important;
          }
        `}} />
        
        {products.map((product) => (
          <a 
            key={product.id}
            target="_self" 
            className="min-w-[140px] w-[140px] h-[240px] snap-start border border-neutral-200/80 rounded-lg overflow-hidden flex flex-col justify-between bg-white active:scale-[0.98] transition-transform" 
            href={product.link}
          >
            {/* تصویر محصول */}
            <div className="w-full bg-neutral-50 aspect-square flex items-center justify-center p-2 shrink-0">
              <div 
                role="img" 
                aria-hidden="false" 
                aria-label={product.title} 
                className="w-full h-full flex items-center justify-center"
                style={{ mixBlendMode: 'multiply' }}
              >
                <picture>
                  <source type="image/webp" srcSet={product.imageWebp} />
                  <source type="image/jpeg" srcSet={product.imageJpg} />
                  <img 
                    className="max-w-full max-h-full object-contain inline-block" 
                    src={product.imageJpg} 
                    alt={product.title} 
                    loading="lazy"
                  />
                </picture>
              </div>
            </div>

            {/* جزئیات و قیمت محصول */}
            <div className="p-2.5 pt-1.5 flex flex-col flex-1 justify-between items-start w-full min-h-0">
              <p className="text-[11px] text-neutral-800 text-right leading-relaxed font-medium overflow-hidden line-clamp-2 w-full">
                {product.title}
              </p>
              
              <div className="w-full flex flex-col items-end gap-0.5 mt-auto pt-1 shrink-0">
                {/* بخش تخفیف در صورت وجود */}
                {product.discountPercent && product.originalPrice && (
                  <div className="w-full flex justify-end items-center gap-1.5">
                    <span className="line-through text-[10px] text-neutral-400">
                      {product.originalPrice}
                    </span>
                    <span className="bg-red-500 text-white text-[9px] font-bold px-1 py-0.2 rounded-full">
                      {product.discountPercent}
                    </span>
                  </div>
                )}
                
                {/* قیمت نهایی */}
                <div className="w-full flex justify-end items-center gap-1">
                  <span className="text-sm font-bold text-neutral-900">
                    {product.price}
                  </span>
                  <div className="flex items-center">
                    <svg className="w-3.5 h-3.5 fill-current text-icon-high-emphasis">
                      <use xlinkHref="#toman"></use>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}

        {/* کارت انتهای اسلایدر "مشاهده همه" */}
        <a 
          target="_blank" 
          rel="noopener noreferrer" 
          className="min-w-[120px] w-[120px] h-[240px] snap-start flex shrink-0 items-center justify-center bg-neutral-50 rounded-lg border border-dashed border-neutral-200 active:bg-neutral-100 transition-colors" 
          href={viewAllLink}
        >
          <div className="flex flex-col items-center justify-center p-4">
            <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-600 shadow-sm flex items-center justify-center shrink-0">
              <svg 
                className="w-5 h-5 fill-current text-neutral-600" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  fillRule="evenodd" 
                  clipRule="evenodd" 
                  d="M15.707 18.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L10.414 12l5.293 5.293a1 1 0 010 1.414z" 
                />
              </svg>
            </div>
            <p className="text-neutral-700 mt-2.5 text-xs font-semibold">مشاهده همه</p>
          </div>
        </a>
      </div>
    </div>
  );
}