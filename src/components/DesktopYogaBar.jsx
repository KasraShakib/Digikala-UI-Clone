import React from 'react';

export default function DesktopYogaBar({ data }) {
  // اگر داده‌ها وجود نداشتند، برای جلوگیری از کرش شدن برنامه چیزی رندر نشود
  if (!data || data.length === 0) return null;

  return (
    <div 
      className="hidden lg:grid w-full max-w-[1336px] mx-auto bg-neutral-100 rounded-2xl border border-neutral-200 overflow-hidden grid-cols-4 select-none" 
      dir="rtl"
    >
      {data.slice(0, 4).map((category, index) => {
        const { title, subtitle, viewAllLink, products = [] } = category;

        return (
          <div 
            key={category.id || index} 
            className={`flex flex-col w-full h-full px-5 py-4 bg-white ${
              index < 3 ? 'border-l border-neutral-100' : ''
            }`}
          >
            {/* هدر دسته‌بندی */}
            <div className="flex items-center mb-3">
              <div className="flex flex-col w-full gap-0.5">
                <h4 className="text-sm font-bold text-neutral-800 text-right truncate">
                  {title}
                </h4>
                {subtitle && (
                  <p className="text-[11px] text-neutral-400 text-right truncate">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>

            {/* گرید محصولات (۲ در ۲) */}
            <div className="grid grid-cols-2 gap-1 bg-neutral-100 p-1 rounded-lg flex-1 min-h-[240px]">
              {products.slice(0, 4).map((product) => (
                <a 
                  key={product.id}
                  className="w-full aspect-square flex items-center bg-white justify-center p-2 rounded hover:opacity-95 transition-opacity" 
                  href={product.link}
                  title={product.title}
                >
                  <div 
                    role="img" 
                    aria-label={product.title} 
                    className="w-full h-full flex items-center justify-center"
                    style={{ mixBlendMode: 'multiply' }}
                  >
                    <picture className="flex items-center justify-center w-full h-full">
                      <source type="image/webp" srcSet={product.imageWebp} />
                      <source type="image/jpeg" srcSet={product.imageJpg} />
                      <img 
                        className="max-w-full max-h-full object-contain" 
                        src={product.imageJpg} 
                        alt={product.title} 
                        loading="lazy"
                      />
                    </picture>
                  </div>
                </a>
              ))}
            </div>

            {/* دکمه مشاهده همه در انتهای ستون */}
            <div className="flex items-center justify-center mt-3">
              <a 
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-neutral-800 transition-colors" 
                href={viewAllLink}
              >
                <span>مشاهده</span>
                <div className="flex">
                  <svg className="w-4 h-4 fill-current text-neutral-500">
                    <use xlinkHref="#chevronLeft"></use>
                  </svg>
                </div>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}