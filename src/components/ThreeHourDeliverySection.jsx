import React, { useState } from 'react';

// دسته‌بندی‌ها
const categories = [
  { id: 'all', label: 'همه' },
  { id: 'beauty', label: 'آرایشی و بهداشتی' },
  { id: 'fashion', label: 'مد و پوشاک' },
  { id: 'health', label: 'سلامت و پزشکی' },
  { id: 'pet', label: 'پت شاپ' },
  { id: 'digital', label: 'کالای دیجیتال' },
  { id: 'sports', label: 'ورزش و سفر' },
  { id: 'stationery', label: 'کتاب و لوازم تحریر' },
  { id: 'toys', label: 'اسباب بازی' },
];

// دیتای محصولات اصلی (برگشت به لیست اولیه شما)
const productsData = [
  {
    id: 581829,
    category: 'beauty',
    title: 'ریمل حجم دهنده کالیستا مدل Extend Volume',
    link: '/product/dkp-581829/ریمل-حجم-دهنده-کالیستا-مدل-Extend-Volume/?variant_id=63423782&product_id=581829',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/6e9fc5f500d4cbe714825b963cb0305d291b73c3_1635866190.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/6e9fc5f500d4cbe714825b963cb0305d291b73c3_1635866190.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: '۲۹٪',
    oldPrice: '۱,۱۴۸,۲۸۴',
    price: '۸۰۳,۸۰۰'
  },
  {
    id: 8675816,
    category: 'beauty',
    title: 'فلوئید ضدآفتاب بی‌رنگ پرایم SPF50 مدل C-Prime Fusion Water مناسب انواع پوست، حجم 40 میلی‌لیتر',
    link: '/product/dkp-8675816/فلوئید-ضدآفتاب-بی‌رنگ-پرایم-SPF50-مدل-C-Prime-Fusion-Water-مناسب-انواع-پوست،-حجم-40-میلی‌لیتر/?variant_id=55073831&product_id=8675816',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/1bc2c5e4376c5b2b39fa7ec8a680c17e60dbc9f4_1754248399.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/1bc2c5e4376c5b2b39fa7ec8a680c17e60dbc9f4_1754248399.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۹۰۳,۰۰۰'
  },
  {
    id: 13179460,
    category: 'beauty',
    title: 'روغن آرگان لایتنس مدل شیشه ای حجم 100 میلی لیتر',
    link: '/product/dkp-13179460/روغن-آرگان-لایتنس-مدل-شیشه-ای-حجم-100-میلی-لیتر/?variant_id=78317440&product_id=13179460',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/28398e0bb3b4359a7d8348b2541999047bb2ac1a_1698678226.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/28398e0bb3b4359a7d8348b2541999047bb2ac1a_1698678226.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۴۴۳,۲۵۰'
  },
  {
    id: 9836819,
    category: 'beauty',
    title: 'وزگیر مو مدل رولی',
    link: '/product/dkp-9836819/وزگیر-مو-مدل-رولی/?variant_id=73859945&product_id=9836819',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/4fa71af23408464e5949bb784b3f31b1440116e9_1767082547.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/4fa71af23408464e5949bb784b3f31b1440116e9_1767082547.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۱۸۳,۵۰۰'
  },
  {
    id: 4531896,
    category: 'beauty',
    title: 'موس مو آیلت مدل Extra Care حجم 200 میلی لیتر',
    link: '/product/dkp-4531896/موس-مو-آیلت-مدل-Extra-Care-حجم-200-میلی-لیتر/?variant_id=57665335&product_id=4531896',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/4838941776e64f09c9c1774faaab308db26e9ad5_1614069506.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/4838941776e64f09c9c1774faaab308db26e9ad5_1614069506.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۲۹۳,۰۰۰'
  },
  {
    id: 90288,
    category: 'beauty',
    title: 'خط چشم مویی مای مدل Waterproof',
    link: '/product/dkp-90288/خط-چشم-مویی-مای-مدل-Waterproof/?variant_id=79342108&product_id=90288',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/436baf71d2efd1ef6a84f10721ad8419f959fe5a_1654064199.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/436baf71d2efd1ef6a84f10721ad8419f959fe5a_1654064199.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: '۲۶٪',
    oldPrice: '۶۵۲,۳۱۴',
    price: '۴۸۰,۰۰۰'
  },
  {
    id: 1552489,
    category: 'beauty',
    title: 'پد آرایش پاک کن ایپک مدل 01 بسته 70 عددی',
    link: '/product/dkp-1552489/پد-آرایش-پاک-کن-ایپک-مدل-01-بسته-70-عددی/?variant_id=80235097&product_id=1552489',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/110832681.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/110832681.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۱۱۲,۵۲۰'
  },
  {
    id: 18341730,
    category: 'beauty',
    title: 'ژل لیفت ابرو مورلی مدل 005',
    link: '/product/dkp-18341730/ژل-لیفت-ابرو-مورلی-مدل-005/?variant_id=65234697&product_id=18341730',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/62672e43eca601d1232cfeaafc8d84a8b2e23437_1739707560.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/62672e43eca601d1232cfeaafc8d84a8b2e23437_1739707560.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۱۰۱,۹۶۰'
  },
  {
    id: 12782036,
    category: 'beauty',
    title: 'ماسک مو آرسس مدل کراتین مناسب برای موهای شکننده و آسیب دیده حجم 500 میلی لیتر',
    link: '/product/dkp-12782036/ماسک-مو-آرسس-مدل-کراتین-مناسب-برای-موهای-شکننده-و-آسیب-دیده-حجم-500-میلی-لیتر/?variant_id=79252374&product_id=12782036',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/e597d9480c9162bf9a1a4f6702f4f79b22407b3f_1771159412.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/e597d9480c9162bf9a1a4f6702f4f79b22407b3f_1771159412.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۴۳۰,۰۰۰'
  },
  {
    id: 18559155,
    category: 'beauty',
    title: 'ژل ابرو مورلی مدل آرگان دار',
    link: '/product/dkp-18559155/ژل-ابرو-مورلی-مدل-آرگان-دار/?variant_id=80376749&product_id=18559155',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/07f07f31c8c18cb03c15c94a08e83a90277f70fd_1741439346.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/07f07f31c8c18cb03c15c94a08e83a90277f70fd_1741439346.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۱۸۸,۰۰۰'
  },
  {
    id: 274935,
    category: 'digital',
    title: 'هارد اکسترنال ای دیتا مدل HD710 Pro ظرفیت 2 ترابایت با استاندارد ارتباطی USB 3.2 Gen1',
    link: '/product/dkp-274935/هارد-اکسترنال-ای-دیتا-مدل-HD710-Pro-ظرفیت-2-ترابایت-با-استاندارد-ارتباطی-USB-3.2-Gen1/?variant_id=78867039&product_id=274935',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/1a4b1821a3f690b2f61c06a09da98fe9dd1db966_1753698940.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/1a4b1821a3f690b2f61c06a09da98fe9dd1db966_1753698940.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۲۳,۵۰۰,۰۰۰'
  },
  {
    id: 88598,
    category: 'beauty',
    title: 'خط چشم ضدآب ماژیکی مای مدل Dip Liner',
    link: '/product/dkp-88598/خط-چشم-ضدآب-ماژیکی-مای-مدل-Dip-Liner/?variant_id=60568120&product_id=88598',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/c79d377d4cb53a1d4092e31091eded48bda14a88_1643097846.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/c79d377d4cb53a1d4092e31091eded48bda14a88_1643097846.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: '۲۸٪',
    oldPrice: '۶۵۲,۳۱۴',
    price: '۴۶۸,۰۰۰'
  },
  {
    id: 1429753,
    category: 'beauty',
    title: 'کرم مرطوب کننده و نرم کننده دست و صورت مای مدل مغذی حاوی ویتامین‌های ضروری پوست',
    link: '/product/dkp-1429753/کرم-مرطوب-کننده/?variant_id=1234567&product_id=1429753',
    imageWebp: 'https://dkstatics-public.digikala.com/digikala-products/5baea74eea866c169c18f772916d49eb4b2a0355_1680333169.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_80/format,webp',
    imageJpg: 'https://dkstatics-public.digikala.com/digikala-products/5baea74eea866c169c18f772916d49eb4b2a0355_1680333169.jpg?x-oss-process=image/resize,m_lfit,h_600,w_600/quality,q_90',
    discount: null,
    oldPrice: null,
    price: '۱۲۵,۰۰۰'
  }
];

const hideScrollbarStyle = {
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
};

export default function ThreeHourDeliverySection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProducts = activeTab === 'all'
    ? productsData
    : productsData.filter(product => product.category === activeTab);

  return (
    <div dir="rtl" className="w-full lg:rounded-2xl mt-5 py-5 overflow-hidden flex justify-center items-center">
    <div dir="rtl" className="w-full lg:rounded-2xl max-w-334" style={{ background: "linear-gradient(135deg, #fcf3eb, #fbf7f4)" }}>
      
      {/* Header Section */}
      <div className="flex items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div aria-hidden="true" className="w-[32px] h-[32px] flex items-center justify-center shrink-0">
            <img 
              className="w-full h-full object-contain" 
              src="https://dkstatics-public.digikala.com/digikala-static/46a559d32a8bd6b8a6043f7d986a1ebb93d9d1b3_1776245865.svg" 
              alt="ارسال ۳ ساعته" 
            />
          </div>
          <span className="truncate text-lg lg:text-xl text-[#1F1F1F] font-extrabold">ارسال ۳ ساعته فروشنده</span>
        </div>
        <a 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex shrink-0 items-center gap-1 font-semibold text-sm text-neutral-800 transition-colors hover:text-neutral-600 focus-visible:outline" 
          href="/search/?nearby_seller_shipment%5B0%5D=%D8%A7%D8%B1%D8%B3%D8%A7%D9%84%20%DB%B3%20%D8%B3%D8%A7%D8%B9%D8%AA%D9%87%20%D9%81%D8%B1%D9%88%D8%B4%D9%86%D8%AF%D9%87&amp;sort=7"
        >
          <span>مشاهده همه</span>
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </a>
      </div>

      {/* Address Section - با آدرس تستی عمومی جایگزین شد */}
      <div className="flex items-center gap-2 px-3 py-3 bg-[#00000005] border border-neutral-100 rounded-lg mt-3 mx-4 cursor-pointer transition-colors hover:bg-[#0000000c]">
        <p className="text-xs lg:text-sm text-neutral-600 grow truncate font-medium">
          <span className="text-neutral-800 font-bold">تحویل به خانه:</span> تهران، میدان ونک، خیابان ملاصدرا، کوچه شیراز جنوبی، پلاک ۱۲، طبقه سوم
        </p>
        <div className="flex shrink-0" aria-hidden="true">
          <svg className="w-4 h-4 fill-neutral-500" viewBox="0 0 24 24">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
          </svg>
        </div>
      </div>

      {/* Category Navigation Bar */}
      <div 
        className="flex flex-nowrap items-center gap-2 mt-4 pb-2 overflow-x-auto select-none" 
        role="tablist" 
        aria-label="دسته‌بندی کالاها"
        style={hideScrollbarStyle}
      >
        <div className="w-2 shrink-0"></div>
        {categories.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs lg:text-sm font-semibold shrink-0 transition-all border border-solid ${
                isActive 
                  ? 'bg-neutral-900 text-white border-neutral-900 shadow-sm' 
                  : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
        <div className="w-2 shrink-0"></div>
      </div>

      {/* Horizontal Scroll Products Slider */}
      <section className="relative w-full mt-4">
        <div 
          className="flex overflow-x-auto overflow-y-hidden gap-3 px-4 pb-2 scroll-smooth"
          style={hideScrollbarStyle}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="w-[155px] lg:w-[170px] shrink-0 h-[290px] lg:h-[310px]">
                <a 
                  target="_self" 
                  className="w-full h-full overflow-hidden flex flex-col justify-between bg-white p-3 rounded-xl border border-neutral-100 hover:shadow-md transition-all duration-200" 
                  href={product.link}
                >
                  {/* Product Image */}
                  <div className="overflow-hidden rounded-md flex justify-center items-center h-[114px] lg:h-[130px] w-full shrink-0">
                    <div className="w-[110px] h-[110px] lg:w-[120px] lg:h-[120px]">
                      <picture>
                        <source type="image/webp" srcSet={product.imageWebp} />
                        <source type="image/jpeg" srcSet={product.imageJpg} />
                        <img 
                          className="w-full h-full object-contain rounded-md" 
                          src={product.imageJpg} 
                          alt={product.title} 
                          loading="lazy"
                        />
                      </picture>
                    </div>
                  </div>

                  {/* Metadata Container */}
                  <div className="flex flex-col flex-grow justify-between mt-2 w-full min-h-0">
                    
                    {/* Fixed Height Text container with line clamp */}
                    <div className="h-[36px] lg:h-[40px] overflow-hidden">
                      <p className="text-[11px] lg:text-xs text-neutral-700 font-medium line-clamp-2 text-right leading-relaxed">
                        {product.title}
                      </p>
                    </div>
                    
                    {/* Price Block */}
                    <div className="w-full shrink-0 pt-2">
                      <div className="flex flex-col gap-1 w-full min-h-[42px] justify-end">
                        {product.discount && (
                          <div className="flex justify-between items-center w-full">
                            <span className="px-1.5 py-0.5 text-[9px] lg:text-[10px] font-bold text-white bg-red-500 rounded-full">
                              {product.discount}
                            </span>
                            {product.oldPrice && (
                              <span className="line-through text-[10px] lg:text-[11px] text-neutral-400 font-medium">
                                {product.oldPrice}
                              </span>
                            )}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-end w-full gap-1">
                          <span className="text-neutral-800 text-sm lg:text-base font-extrabold">{product.price}</span>
                          <span className="text-[9px] lg:text-[10px] text-neutral-500 font-medium">تومان</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </a>
              </div>
            ))
          ) : (
            <div className="w-full text-center py-10 text-neutral-400 text-sm font-medium">
              کالایی در این دسته‌بندی با ارسال ۳ ساعته موجود نیست.
            </div>
          )}
        </div>
      </section>
    </div>
    </div>
  );
}