import React from 'react';

export default function BlogSection() {
  const articles = [
    {
      id: 1,
      title: "آخر هفته فیلم و سریال چی ببینیم؟ (هفته چهارم تیر ۱۴۰۵)",
      link: "/mag/movies-to-watch-at-the-weekends/",
      imageWebp: "https://www.digikala.com/mag/wp-content/uploads/2026/07/Movies-to-watch-this-weekend.jpg?x-oss-process=image/format,webp",
      imageJpeg: "https://www.digikala.com/mag/wp-content/uploads/2026/07/Movies-to-watch-this-weekend.jpg",
    },
    {
      id: 2,
      title: "سفر به تهران؛ راهنمای کامل گردش، اقامت و تجربه پایتخت",
      link: "/mag/tehran-travel-guide/",
      imageWebp: "https://www.digikala.com/mag/wp-content/uploads/2026/07/alena-vavrdova-85J1JQsD6aw-unsplash.jpg?x-oss-process=image/format,webp",
      imageJpeg: "https://www.digikala.com/mag/wp-content/uploads/2026/07/alena-vavrdova-85J1JQsD6aw-unsplash.jpg",
    },
    {
      id: 3,
      title: "راهنمای ثبت‌نام ایران خودرو تیرماه ۱۴۰۵؛ بدون قرعه‌کشی و پلاک فعال",
      link: "/mag/ikco-registration-july-2026/",
      imageWebp: "https://www.digikala.com/mag/wp-content/uploads/2026/07/ikco-registration-july-2026.jpg?x-oss-process=image/format,webp",
      imageJpeg: "https://www.digikala.com/mag/wp-content/uploads/2026/07/ikco-registration-july-2026.jpg",
    },
    {
      id: 4,
      title: "جاهای دیدنی تهران در شب؛ ۳۵ پاتوق برای شب‌گردی",
      link: "/mag/tehran-attractions-at-night/",
      imageWebp: "https://www.digikala.com/mag/wp-content/uploads/2026/07/1_resized-8.webp?x-oss-process=image/format,webp",
      imageJpeg: "https://www.digikala.com/mag/wp-content/uploads/2026/07/1_resized-8.webp",
    }
  ];

  return (
    // اعمال کلاس max-w-[1336px] برای کنترل دقیق پهنای کامپوننت روی صفحات بزرگ
    <div className="w-full max-w-[1336px] mx-auto lg:px-4 px-5">
      <div className="w-full bg-neutral-000 user-select-none lg:rounded-large border border-neutral-100 py-4 lg:p-5">
        
        {/* Header Section */}
        <div className="flex justify-between pb-4 items-center px-1 lg:px-0">
          <div className="text-h5 text-neutral-900 font-bold">خواندنی‌ها</div>
          <span data-cro-id="hp-more-blogs" className="shrink-0">
            <a 
              className="inline-flex items-center cursor-pointer styles_Anchor--secondary__O6yMj text-button-2 text-secondary-500 hover:text-secondary-600 transition-colors" 
              href="/mag/"
            >
              <span className="ml-1 text-sm lg:text-base">مطالب بیشتر در دیجی‌کالا مگ</span>
              <div className="flex" aria-hidden="false">
                <svg 
                  style={{ width: '18px', height: '18px', fill: 'currentColor' }} 
                  viewBox="0 0 24 24"
                >
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </div>
            </a>
          </span>
        </div>

        {/* Grid Container - ریسپانسیو شده برای تک ستونه روی موبایل و ۴ ستونه روی دسکتاپ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch justify-around">
          {articles.map((article) => (
            <a 
              key={article.id}
              data-cro-id="hp-blogs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-neutral-000 mb-1 border border-neutral-200 user-select-none rounded-medium flex flex-col h-full overflow-hidden styles_ArticleCard__container__ZF7Ur hover:shadow-md transition-shadow" 
              href={article.link}
            >
              <div role="img" aria-hidden="false" aria-label={article.title} style={{ lineHeight: 0 }}>
                <picture>
                  <source type="image/webp" srcSet={article.imageWebp} />
                  <source type="image/jpeg" srcSet={article.imageJpeg} />
                  <img 
                    className="w-full styles_ArticleCard__image__bywyd inline-block" 
                    src={article.imageJpeg} 
                    alt={article.title} 
                    style={{ objectFit: 'cover', height: '180px' }} 
                  />
                </picture>
              </div>
              <div className="mt-3 mb-4 px-4 ellipsis-2 text-body-2 text-neutral-900 w-full text-right leading-relaxed font-medium">
                {article.title}
              </div>
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}