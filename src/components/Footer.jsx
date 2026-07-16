import React, { useState } from 'react';

export default function Footer() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: 'با دیجی‌کالا',
      links: [
        { label: 'اتاق خبر دیجی‌کالا' },
        { label: 'فروش در دیجی‌کالا' },
        { label: 'فرصت‌های شغلی' },
        { label: 'گزارش تخلف در دیجی‌کالا' },
        { label: 'تماس با دیجی‌کالا' },
        { label: 'درباره دیجی‌کالا' },
      ]
    },
    {
      title: 'خدمات مشتریان',
      links: [
        { label: 'پاسخ به پرسش‌های متداول' },
        { label: 'رویه‌های بازگرداندن کالا' },
        { label: 'شرایط استفاده' },
        { label: 'حریم خصوصی' },
        { label: 'گزارش باگ' },
      ]
    },
    {
      title: 'راهنمای خرید از دیجی‌کالا',
      links: [
        { label: 'نحوه ثبت سفارش' },
        { label: 'رویه ارسال سفارش' },
        { label: 'شیوه‌های پرداخت' },
      ],
      hideOnMobile: true
    }
  ];

  const partners = [
    { href: 'https://www.digikala.com/mag/', label: 'مجله اینترنتی دیجی‌کالا مگ', src: 'https://dkstatics-public.digikala.com/digikala-static/4801e91f7b612493262538e3fad2d1d268f7e9f0_1758969413.svg' },
    { href: 'https://www.mydigipay.com/', label: 'بهترین راهکارهای پرداخت آنلاین', src: 'https://www.digikala.com/statics/img/svg/footer/digipay.svg' },
    { href: 'https://www.digistyle.com/', label: 'خرید آنلاین مد و لباس از فروشگاه اینترنتی دیجی‌استایل', src: 'https://www.digikala.com/statics/img/svg/footer/digistyle.svg' },
    { href: 'https://www.digikala.com/plus/landing/', label: 'خدمات ویژه دیجی‌کالا برای کاربران با اشتراک پلاس', src: 'https://www.digikala.com/statics/img/svg/footer/digiplus.svg' },
    { href: 'https://www.digikala.com/digiclub/', label: 'دیجی کلاب باشگاه مشتریان دیجیکالا', src: 'https://www.digikala.com/statics/img/svg/footer/digiclub.svg' },
    { href: 'https://digikalajet.com/', label: 'خرید آنی سوپرمارکتی از فروشگاه های نزدیک', src: 'https://www.digikala.com/statics/img/svg/footer/jet.svg' },
    { href: 'https://www.digikalaads.com/', label: 'دیجی‌کالا ادز', src: 'https://dkstatics-public.digikala.com/digikala-static/6d8b4e67f90b80c581949f1e680aeaa60fa49d0e_1770621595.svg' },
    { href: 'https://mehr.digikala.com/', label: 'دیجیکالا مهر - زنجیره مهربانی و لبخند', src: 'https://www.digikala.com/statics/img/svg/footer/digiMehr.svg' },
    { href: 'https://diginext.ir/', label: 'مرکز نوآوری و فناوری گروه دیجی‌کالا', src: 'https://www.digikala.com/statics/img/svg/footer/diginext.svg' },
    { href: 'https://digiexpress.ir/', label: 'سیستم حمل و نقل دیجی‌کالا', src: 'https://www.digikala.com/statics/img/svg/footer/digiexpress.svg' },
    { href: 'https://ganje.net/?utm_source=Digikala_web&utm_medium=Footer', label: 'گنجه', src: 'https://www.digikala.com/statics/img/svg/footer/ganjeh.svg' },
    { href: 'https://digify.shop/', label: 'دیجی‌فای', src: 'https://www.digikala.com/statics/img/svg/footer/digify.svg' },
    { href: 'https://smartech.ir/', label: 'اسمارتک', src: 'https://www.digikala.com/statics/img/svg/footer/smartech.svg' },
    { href: 'https://b2b.digikala.com/?utm_source=DK&utm_medium=FooterBadge&utm_campaign=DKtraffic', label: 'دیجی‌کالا بیزینس', src: 'https://www.digikala.com/statics/img/svg/footer/digikala-business.svg' },
    { href: 'https://service.digikala.com/', label: 'دیجی‌کالا سرویس', src: 'https://dkstatics-public.digikala.com/digikala-static/d71fbbf34e40eca5197d564c70539434cc21a37c_1758969423.svg' },
    { href: 'https://www.miare.ir/', label: 'میاره', src: 'https://dkstatics-public.digikala.com/digikala-static/e7661075abe11edde27e6d550c3507756122e1cf_1758969434.svg' },
    { href: 'https://www.vidomart.shop', label: 'ویدومارت', src: 'https://dkstatics-public.digikala.com/digikala-static/9814bb50f330280b887fe545a6074cc72f33388e_1758978427.svg' },
    { href: 'https://www.digikala.com/wealth/my-assets/', label: 'طلای دیجیتال', src: 'https://www.digikala.com/statics/img/svg/footer/digital-gold.svg' },
  ];

  return (
    <footer className="w-full bg-white border-t border-neutral-200 pt-8" dir="rtl">
      <div className="max-w-[1440px] mx-auto px-5">
        
        {/* بخش اول: لوگوی اصلی دیجی‌کالا و دکمه بازگشت به بالا */}
        <div className="flex justify-between items-center select-none">
          <div className="ml-4" role="img" aria-label="digikala - دیجی کالا" style={{ width: '195px', height: '30px' }}>
            <img 
              className="w-full h-full object-contain" 
              src="https://www.digikala.com/brand/full-horizontal.svg" 
              width="195" 
              height="30" 
              alt="digikala - دیجی کالا" 
            />
          </div>
          <button 
            onClick={handleScrollToTop} 
            className="relative flex items-center justify-center px-4 py-2 border border-neutral-300 rounded-lg text-xs font-semibold text-neutral-500 hover:bg-neutral-50 transition-colors cursor-pointer"
          >
            <span className="ml-2">بازگشت به بالا</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4 text-neutral-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* اطلاعات تماس */}
        <div className="mb-8 mt-6 md:mt-4 flex items-center flex-wrap lg:flex-nowrap text-sm text-neutral-600 gap-y-2">
          <p className="shrink-0">تلفن پشتیبانی ۶۱۹۳۰۰۰۰ - ۰۲۱</p>
          <div className="px-5 text-neutral-300 hidden md:block">|</div>
          <p className="shrink-0">۰۲۱-۹۱۰۰۰۱۰۰</p>
          <div className="px-5 text-neutral-300 hidden md:block">|</div>
          <p className="w-full md:w-auto mt-1 md:mt-0 text-neutral-500 font-light">۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم</p>
        </div>

        {/* ویژگی‌های دیجی‌کالا */}
        <div className="flex my-8 items-center justify-between select-none hidden lg:flex border-b border-neutral-100 pb-6">
          {[
            { img: 'express-delivery.svg', label: 'امکان تحویل اکسپرس' },
            { img: 'cash-on-delivery.svg', label: 'امکان پرداخت در محل' },
            { img: 'support.svg', label: '۷ روز هفته، ۲۴ ساعته' },
            { img: 'days-return.svg', label: 'هفت روز ضمانت بازگشت کالا' },
            { img: 'original-products.svg', label: 'ضمانت اصل بودن کالا' },
          ].map((item, index) => (
            <div 
              key={index} 
              className="flex py-3 flex-col items-center justify-between text-center grow gap-y-2"
            >
              <img 
                src={`https://www.digikala.com/statics/img/svg/footer/${item.img}`} 
                width="56" 
                height="56" 
                alt={item.label} 
                className="object-cover" 
              />
              <p className="text-xs text-neutral-700">{item.label}</p>
            </div>
          ))}
        </div>

        {/* لینک‌های منو، شبکه‌های اجتماعی و خبرنامه */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-8 border-b border-neutral-100 pb-8">
          {footerLinks.map((column, idx) => (
            <div key={idx} className={column.hideOnMobile ? 'hidden md:block' : ''}>
              <p className="text-neutral-800 font-bold text-sm mb-4">{column.title}</p>
              <div className="flex flex-col gap-y-3">
                {column.links.map((link, lIdx) => (
                  <span 
                    key={lIdx} 
                    className="text-xs text-neutral-500 hover:text-red-500 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* ستون شبکه‌های اجتماعی و فیلد ایمیل */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-neutral-800 font-bold text-sm mb-4">همراه ما باشید!</p>
            <div className="flex items-center gap-x-4 mb-6">
              <div className="flex items-center gap-x-4 text-neutral-400">
                <span className="hover:text-neutral-600 cursor-pointer transition-colors">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </span>
                <span className="hover:text-neutral-600 cursor-pointer transition-colors">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </span>
                <span className="hover:text-neutral-600 cursor-pointer transition-colors">
                  <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </span>
              </div>
            </div>

            <h4 className="hidden md:block text-xs text-neutral-700 font-bold mb-3">با ثبت ایمیل، از جدید‌ترین تخفیف‌ها با‌خبر شوید</h4>
            <div className="w-full flex items-center">
              <form onSubmit={(e) => e.preventDefault()} className="w-full flex gap-2">
                <div className="grow bg-neutral-100 rounded-lg px-3 py-2 flex items-center">
                  <input 
                    className="bg-transparent text-xs text-neutral-800 placeholder-neutral-400 w-full outline-none border-none" 
                    type="email" 
                    placeholder="ایمیل شما" 
                  />
                </div>
                <button 
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer shrink-0" 
                  type="submit"
                >
                  ثبت
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* بخش دریافت اپلیکیشن */}
        <div className="flex flex-col lg:flex-row mb-8 px-5 rounded-xl bg-[#3c4b66] py-4 items-center justify-between text-white gap-4">
          <div className="flex items-center gap-x-4">
            <img 
              src="https://www.digikala.com/statics/img/png/footerlogo2.png" 
              width="44" 
              height="44" 
              alt="دیجی‌کالا" 
              className="object-cover rounded-lg" 
            />
            <div className="text-lg font-bold">دانلود اپلیکیشن دیجی‌کالا</div>
          </div>
          <div className="flex items-center flex-wrap justify-center lg:justify-end gap-3">
            {[
              { img: 'coffe-bazzar.svg', alt: 'کافه‌بازار' },
              { img: 'myket.svg', alt: 'مایکت' },
              { img: 'sib-app.svg', alt: 'سیب‌اپ' },
            ].map((store, index) => (
              <div key={index} className="h-11 rounded select-none">
                <img 
                  src={`https://www.digikala.com/statics/img/svg/appStores/${store.img}`} 
                  height="44" 
                  alt={`دریافت از ${store.alt}`} 
                  className="h-full object-contain rounded" 
                />
              </div>
            ))}
            <div className="hidden lg:block h-11 bg-white/10 p-2.5 rounded-lg">
              <img 
                src="https://www.digikala.com/statics/img/svg/More.svg" 
                width="24" 
                height="24" 
                alt="بیشتر" 
                className="object-cover" 
              />
            </div>
          </div>
        </div>

        {/* متون سئو و دکمه مشاهده بیشتر */}
        <div className="flex items-start justify-between border-t border-neutral-100 py-8 gap-8 flex-wrap lg:flex-nowrap">
          <div className="grow max-w-4xl">
            <div className="text-neutral-500 text-xs leading-6">
              
              {/* بخش اولیه: همیشه و به طور کامل قبل از کلیک نمایش داده می‌شود */}
              <h1 className="text-base font-bold text-neutral-800 mb-2">دیجی کالا؛ بزرگترین فروشگاه اینترنتی ایران</h1>
              <p className="font-light">
                دیجی کالا سال‌ها است که به انتخاب اول بسیاری از خریداران اینترنتی تبدیل شده است. دیجی کالا به عنوان بزرگ‌ترین و معتبرترین فروشگاه آنلاین ایران، شناخته‌شده‌ترین فروشگاه نیز محسوب می‌شود. این فروشگاه آنلاین نه‌تنها گسترده‌ترین تنوع کالا را در دسته‌بندی‌های مختلف ارائه می‌دهد، بلکه با خدمات بی‌نظیر، ارسال سریع، ضمانت اصل بودن کالا و پشتیبانی حرفه‌ای، استاندارد جدیدی در خرید اینترنتی ایران تعریف کرده است.
              </p>

              {/* بخش ثانویه: پس از کلیک روی دکمه ظاهر می‌شود */}
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  isExpanded ? 'max-h-[4000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="mb-4 font-light">
                  این فروشگاه با سال‌ها تجربه و اعتماد مشتریان، کامل‌ترین و بهترین گزینه برای خرید آنلاین در ایران محسوب می‌شود.
                </p>

                <h2 className="text-sm font-bold text-neutral-800 mb-2">ویژگی های مهم دیجی کالا</h2>
                <p className="mb-4 font-light">
                  یکی از ویژگی‌های مهم در خرید از دیجی کالا، تنوع بی‌نظیر محصولات است. این فروشگاه اینترنتی طیف وسیعی از کالاها را در دسته‌های مختلف از جمله لوازم دیجیتال، لوازم خانگی، مد و پوشاک، لوازم آرایشی و بهداشتی، محصولات سلامت و زیبایی، و بسیاری از محصولات دیگر ارائه می‌دهد. به عنوان مثال، اگر به دنبال خرید یا بررسی قیمت گوشی باشید، دیجی کالا مجموعه‌ای از بهترین گوشی‌ها از برندهای معتبر اپل و سامسونگ مانند آیفون ۱۷، گوشی S25، گوشی‌های مختلف از برند شیائومی مانند شیائومی نوت ۱۴ و بسیاری از برندهای دیگر را در اختیار شما قرار می‌دهد. همچنین برای علاقه‌مندان به لوازم دیجیتال، این فروشگاه اینترنتی انواع لپ تاپ، تلویزیون، اسپیکر، و هندزفری بلوتوثی با کیفیت بالا را برای خرید آنلاین ارائه می‌دهد. دیجی کالا، مقصدی بی‌پایان برای خرید آسان، سریع و مطمئن است. راهی که هر آنچه نیاز دارید از قیمت لپ تاپ تا یک ایرپاد مطمئن را در اختیار شما قرار می‌دهد.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">ارسال سریع و مطمئن کالا</h3>
                <p className="mb-4 font-light">
                  یکی از مهم‌ترین دغدغه‌های کاربران خرید آنلاین، زمان تحویل کالا است. دیجی کالا برای حل این مشکل، گزینه‌های مختلف ارسال را در نظر گرفته است تا کاربران بتوانند بر اساس نیاز خود، روش ارسال مناسب را انتخاب کنند. به عنوان مثال، ارسال کالا به صورت تحویل امروز با ارسال سریع دیجی‌کالا، از جمله روش‌های خرید سریع از این فروشگاه اینترنتی است. این امکانات باعث می‌شود که خریداران بتوانند سفارش خود را در کوتاه‌ترین زمان ممکن دریافت کنند. علاوه بر این، در صورتی که کالای خریداری شده از لحاظ کیفیت یا هر دلیل دیگری رضایت مشتری را جلب نکرده باشد، دیجی کالا ضمانت بازگشت کالا را ارائه می‌دهد. این ویژگی موجب اعتماد بیشتر مشتریان به خرید آنلاین از فروشگاه اینترنتی دیجی کالا شده است.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">تخفیف های ویژه و جشنواره ها</h3>
                <p className="mb-4 font-light">
                  دیجی کالا به طور منظم جشنواره‌ها و تخفیف‌های ویژه‌ای را برگزار می‌کند که برای مشتریان فرصت خرید کالاهای باکیفیت با قیمت‌های مناسب به همراه خواهد داشت. این تخفیف‌ها در ایام خاص مانند بلک فرایدی یا همان حراج جمعه سیاه، خرید هدیه روز مادر و کادو روز پدر، شب یلدا و جشنواره‌های فصلی تابستان و زمستان توجه بسیاری از خریداران را جلب می‌کند. در این جشنواره‌ها، دیجی کالا تخفیف‌های عالی روی محصولات مختلف از جمله گوشی‌های موبایل، لپ تاپ‌ها، تلویزیون‌ها، و حتی محصولات مناسب سازمانی مثل پک هدیه یلدا ارائه می‌دهد. می‌توانید گوشی ایفون ۱۶ یا گوشی S25 را با تخفیف‌های ویژه خریداری کنید و از قیمت مناسب بهره‌مند شوید. دیجی کالا فراتر از یک فروشگاه اینترنتی، یک تجربه خرید مطمئن در بین کاربران مختلف بوده است که با ارائه بزرگ‌ترین تنوع کالا، قیمت‌های مختلف و خدماتی بی‌نقص، به مقصد اول خریداران آنلاین در ایران تبدیل شده است.
                </p>

                <h2 className="text-sm font-bold text-neutral-800 mb-2">انواع محصولات فروشگاه دیجی کالا</h2>
                <p className="mb-4 font-light">
                  دیجی کالا دارای محصولات متنوعی در گروه‌های مختلف است که خرید آنها بسیار راحت و سریع است. به عنوان مثال، اگر به دنبال قاب گوشی یا هندزفری بلوتوثی باشید، می‌توانید مدل‌های مختلف و برندهای گوناگونی را در این فروشگاه پیدا کنید.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">موبایل و کالای دیجیتال</h3>
                <p className="mb-4 font-light">
                  دیجی‌کالا انواع گوشی‌های هوشمند از برندهای معتبر جهانی مانند سامسونگ، اپل، شیائومی و هواوی را با مشخصات و قیمت‌های متنوع عرضه می‌کند. علاوه بر موبایل، دیجی‌کالا مجموعه‌ای از لوازم جانبی مانند هدفون، هندزفری، ساعت‌های هوشمند، تبلت‌ها و لپ تاپ را نیز در اختیار مشتریان قرار می‌دهد. با امکان مقایسه محصولات، مطالعه نظرات کاربران و دسترسی به جدیدترین مدل‌ها، دیجی‌کالا به یکی از مقاصد اصلی خرید آنلاین در حوزه موبایل و کالای دیجیتال تبدیل شده است. از دهه گذشته همواره دیجی کالا به عنوان اولین گزینه برای خرید گوشی های سامسونگ، آیفون های اپل و گوشی شیائومی محسوب می‌شده است و تا امروز هم در عرضه این موبایل های محبوب به بازار، دیجی‌کالا اولین فروشگاه آنلاین بوده است.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">کتاب و لوازم تحریر</h3>
                <p className="mb-4 font-light">
                  کتاب، لوازم تحریر و هنر در دیجی کالا یک مجموعه بی‌نظیر از محصولات فرهنگی و هنری است که به علاقه‌مندان به کتابخوانی، هنر و نوشتن کمک می‌کند تا دنیای خود را گسترش دهند. از کتاب‌های چاپی و کتاب‌های صوتی گرفته تا مجلات خارجی و داخلی و آثار معروف‌ترین نویسندگان مثل سعدی، حافظ، مولانا و فروغ فرخزاد، تمامی نیازهای کتابخوان‌ها را پوشش می‌دهد. همچنین با مجموعه‌ای از لوازم تحریر، ابزار نقاشی و رنگ‌آمیزی، آلبوم‌های عکس و فرش‌های دستبافت، به شما این امکان را می‌دهد تا دنیای هنر و خلاقیت خود را به بهترین نحو پرورش دهید. همچنین هر سال تقریبا همزمان با تهران و نمایشگاه بین المللی کتاب، دیجی کالا نمایشگاه مجازی کتاب خود را برگزار می‌کند تا آنها که فرصت حضور در نمایشگاه را ندارند، بتوانند مجازی از کتاب ها بازدید و خرید کنند.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">لوازم آرایشی و بهداشتی</h3>
                <p className="mb-4 font-light">
                  در دسته محصولات آرایشی و بهداشتی، دیجی کالا مجموعه‌ای از بهترین و پرطرفدارترین برندهای جهانی را در اختیار کاربران قرار می‌دهد. محصولات متنوعی همچون مرطوب كننده‌ها، كرم پودر، ضدآفتاب، ريمل و رژلب از برندهایی مانند لورال، کلینیک و میبلین در دیجی کالا موجود هستند که برای هر سلیقه و نیاز قابل انتخاب هستند. علاوه بر این، شما می‌توانید محصولات مراقبت از پوست و مو مانند شامپو، کرم‌های ضد چروک و ماسک صورت را در این فروشگاه بیابید و خرید آنلاین خود را به راحتی انجام دهید. دیجی کالا، بزرگ‌ترین و معتبرترین فروشگاه آنلاین لوازم آرایشی ایران، جایی که تنوع، کیفیت و اطمینان در خرید یکجا جمع شده‌اند.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">خرید آنلاین طلا و جواهرات</h3>
                <p className="mb-4 font-light">
                  دیجی کالا به عنوان بزرگترین فروشگاه اینترنتی ایران، یکی از بهترین گزینه‌ها برای خرید طلا و جواهرات آنلاین است. شما می‌توانید خريد گردنبند طلا، انگشتر طلا، گوشواره زنانه طلا و دستبند طلا را با بهترین قیمت‌ طلا از دیجی کالا انجام دهید. این فروشگاه مجموعه‌ای از بهترین برندهای طلا و جواهرات را در اختیار مشتریان قرار داده است که انتخاب خرید را برای آنها بسیار آسان می‌کند. همچنین می‌توانید خريد سكه، و حتی ربع سكه را نیز از این فروشگاه با راحت‌ترین روش انجام دهید.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">اسباب بازی</h3>
                <p className="mb-4 font-light">
                  این قسمت شامل تمامی نیازهای ضروری برای مراقبت، بهداشت، سرگرمی و راحتی کودک از بدو تولد تا دوران کودکی است. از لوازم بهداشت و حمام کودک و نوزاد مانند پوشک، دستمال مرطوب، شامپو کودک، حوله و وان حمام نوزاد گرفته تا محصولات ویژه‌ای مثل مینی واش و شامپو کودک و نوزاد، همه در این مجموعه موجود هستند. همچنین برای راحتی بیشتر، انواع پوشاک و کفش کودک و نوزاد از لباس نوزادی تا کفش پسرانه، کوله پشتی پسرانه، لباس دخترانه و کفش دخترانه به صورت آنلاین در دسترس شما قرار دارند. کودکان به سرگرمی‌های ویژه نیاز دارند، از همین رو دیجی کالا مجموعه‌ای کامل از اسباب بازی‌ها از جمله پازل‌ها، لگو و ساختنی‌ها، عروسک‌ها، فیگورها و اسپینر‌ها را به شما ارائه می‌دهد.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">لوازم خانگی و مبلمان</h3>
                <p className="mb-4 font-light">
                  در دسته‌بندی لوازم خانگی، دیجی کالا محصولات متنوعی را ارائه می‌دهد که برای راحتی و زیبایی خانه و آشپزخانه شما طراحی شده‌اند. از جمله مبل راحتی، سرویس‌های خواب، آینه‌های دکوراتیو، و ظروف آشپزخانه که همگی از برندهای معتبر و با کیفیت تولید شده‌اند. شما می‌توانید قابلمه و تابعه، یخچال، ماشین لباسشویی و بسیاری از لوازم خانگی دیگر را از دیجی کالا خریداری کنید. مبل‌های راحتی یکی از پرطرفدارترین محصولات خانگی در دیجی کالا هستند. این مبل‌ها در انواع طرح‌ها و رنگ‌ها و از برندهای معتبر ساخته شده‌اند که با هر دکوراسیونی هماهنگ می‌شوند. همچنین در دیجی کالا انواع سرویس خواب با کیفیت بالا و طراحی روز دنیا در دسترس است. علاوه بر این، اگر به دنبال آینه دکوراتیو یا سایر لوازم تزئینی منزل هستید، این فروشگاه بهترین انتخاب‌ها را به شما ارائه می‌دهد.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">سوپرمارکت دیجی کالا</h3>
                <p className="mb-4 font-light">
                  در دسته‌بندی خوراکی‌ها و کالاهای اساسی دیجی کالا، شما می‌توانید انواع محصولات ضروری و پرمصرف روزانه خود را پیدا کنید. از شیرینی و آجیل تا نان تازه و نبات خوشمزه گرفته و رب گوجه، ماکارونی، قند، رب انار، برنج و شکر و حتی شیر و لبنیات همه این محصولات با بالاترین کیفیت و از برندهای معتبر در دسترس شما قرار دارند. این مجموعه شامل همه آن چیزی است که برای تهیه یک وعده غذایی کامل و سالم به آن نیاز دارید. خرید از سوپر مارکت آنلاین کمک می‌کند که به راحتی و در کمترین زمان ممکن، مواد اولیه مورد نیاز خود را با قیمت‌های مناسب و با تضمین کیفیت دریافت کنید.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">محصولات بومی و محلی</h3>
                <p className="mb-4 font-light">
                  در این بخش از دیجی کالا، از برنج، روغن، عسل طبیعی، حلوا شکری، ارده و کنجد سنتی گرفته تا کیک و شیرینی خانگی، لواشک، برگه و آلوچه خانگی، محصولات اصیل و با کیفیت ارائه می‌شود. همچنین، انواع لبنیات سنتی، کره گیاهی و حیوانی محلی، خرمای محلی و خشکبار و آجیل سنتی به همراه غلات و حبوبات ارگانیک، ادویه‌ها و چاشنی‌های ارگانیک نظیر زعفران و زرشک ارگانیک از دیگر گزینه‌های این دسته هستند. برای علاقه‌مندان به دکوراسیون سنتی نیز، محصولاتی مانند لوستر دست ساز، مجسمه‌های سنتی، گلدان و تابلو سنتی، کاشی و آینه سنتی و ظروف آشپزخانه دست ساز از جنس سنتی وجود دارد که خانه شما را به محیطی گرم و اصیل تبدیل خواهد کرد.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">ابزار آلات و تجهیزات</h3>
                <p className="mb-4 font-light">
                  این بخش شامل ابزار برقی و غیر برقی در دیجی کالا مجموعه‌ای کامل از ابزارهای مورد نیاز برای پروژه‌های صنعتی، تعمیرات و ساخت می‌شود. از ابزارهای برقی مانند دریل، پیچ گوشتی، فرز، سنگ رومیزی، موتور برق و مکنده-دمنده گرفته تا ابزارهای غیر برقی مثل ابزار دستی، نردبان، اره و مجموعه ابزار، این دسته برای هر نیازی ابزار مناسب را ارائه می‌دهد. همچنین کمپرسور هوا، دستگاه جوش، هویه و ابزار برش و تراشکاری برای انجام کارهای دقیق صنعتی موجود است. به‌علاوه انواع لوازم روانکاری، چسب صنعتی، پیچ و مهره، ماسک تنفسی، لوازم ایمنی و کار و شیرآلات به تکمیل نیازهای شما برای کارهای ساختمانی و صنعتی کمک می‌کند. دیجی کالا یک راهکار کامل برای پروژه‌های حرفه‌ای و خانگی است.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">پوشاک</h3>
                <p className="mb-4 font-light">
                  از لباس‌های مردانه شامل هودی، سویشرت، ژاکت، پیراهن، شلوار جین، پالتو، کاپشن، کفش و اکسسوری تا پوشاک زنانه نظیر مانتو، بلوز، تیشرت، لباس مجلسی، لباس خواب، کاپشن و کفش زنانه، همگی در این دسته‌بندی موجود هستند. همچنین برای بچگانه‌ها، از لباس‌های راحتی و خواب، پوشاک ورزشی تا کفش و صندل بچگانه، به‌راحتی می‌توانید کالای مناسب را پیدا کنید. این بخش شامل برندهای معتبر مانند هامتو، چرم مشهد، اسمارا، کروم، گردیه و چرم عطارد است که پوشاک با کیفیت بالا را ارائه می‌دهند. خرید آنلاین لباس از دیجی کالا فرصتی برای همه فروشنده های شناخته شده کشور فراهم کرده است تا فروش اینترنتی بیشتری را تجربه کنند. همچنین شما کاربران می‌توانید طیف وسیعی از پوشاک و انواع ساعت برند را به راحتی و از طریق پروفایل همیشگی خود در دیجی‌کالا خریداری کنید. علاقه‌مندان به فوتبال می‌توانند جدیدترین محصولات و پوشاک هواداری تیم ملی ایران و تیم ملی آرژانتین را نیز در میان تنوع بالای کالاهای این فروشگاه آنلاین پیدا کنند.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">تجهیزات پزشکی و سلامت</h3>
                <p className="mb-4 font-light">
                  در این بخش از تجهیزات پزشکی مانند فشارسنج، ترازو، تب سنج و دماسنج گرفته تا دستگاه‌های تنفسی و تجهیزات حرفه‌ای پزشکی، موجود هستند. برای کنترل بیماری‌هایی مانند دیابت و سرماخوردگی، محصولات مناسبی از جمله کیسه نمک، رطوبت‌گیر، و دستگاه‌های تب سنج ارائه می‌شود. علاوه بر این، ماساژور و پد و کیسه آب گرم به شما کمک می‌کنند تا در خانه از تسکین درد و آرامش بیشتری برخوردار شوید.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">محصولات ورزشی و سفر</h3>
                <p className="mb-4 font-light">
                  دیجی کالا همچنین برای علاقه‌مندان به ورزش و سفر ، محصولات متنوعی را در دسته‌بندی‌های مختلف ارائه می‌دهد مثل اطلاع از جدول بازی جام جهانی 2026. اگر به دنبال خرید وسایل ورزشی برای بدنسازی، ورزش‌های هوازی، یا کمپینگ هستید، دیجی کالا مجموعه‌ای از لوازم ورزشی از جمله وزنه، ساک ورزشی، قمقمه و بسیاری از لوازم دیگر را ارائه می‌دهد. همچنین شما می‌توانید برای سفرهای خود، ساک‌های مسافرتی، کوله پشتی‌های کوهنوردی و لوازم کمپینگ را از این فروشگاه خریداری کنید.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">کارت هدیه</h3>
                <p className="mb-4 font-light">
                  کارت هدیه‌ها راهی عالی برای هدیه دادن به عزیزانتان هستند و در دیجی کالا انواع مختلفی از آنها برای مناسبت‌های گوناگون وجود دارد. شما می‌توانید کارت هدیه فیزیکی دیجی کالا را به صورت عمومی یا براساس مناسبت‌های خاص همچون تولد یا سالگرد خریداری کنید. همچنین، کارت هدیه براساس قیمت امکان انتخاب هدیه‌ای مناسب با بودجه شما را فراهم می‌کند. علاوه بر کارت‌های فیزیکی، کارت هدیه الکترونیکی دیجی کالا هم برای افرادی که به دنبال یک گزینه سریع و آسان هستند، وجود دارد.
                </p>

                <h3 className="text-sm font-bold text-neutral-800 mb-2">مکمل های غذایی</h3>
                <p className="mb-4 font-light">
                  دیجی کالا همچنین به عنوان یکی از مراجع معتبر برای خرید مکمل نیز شناخته می‌شود. شما می‌توانید انواع قرص‌های ویتامین، منيزيم، زينك، ويتامين C و بسیاری از مکمل‌های دیگر را از برندهای معروف و معتبر در دیجی کالا پیدا کنید. این مکمل‌ها به سلامت شما کمک می‌کنند و برای تقویت سیستم ایمنی بدن یا افزایش انرژی و بهبود وضعیت پوست و مو مفید هستند.
                </p>
                <p className="mb-4 font-light">
                  در آخر باید گفت خرید از دیجی کالا به دلیل تنوع بالای محصولات، خدمات ارسال سریع، تخفیف‌های ویژه، و امکان خرید آنلاین کالاهای متنوع از برندهای معتبر، یکی از بهترین انتخاب‌ها برای خریداران آنلاین در ایران است. با استفاده از خدمات دیجی کالا، خریدی مطمئن، سریع و راحت را تجربه خواهید کرد.
                </p>
              </div>

              {/* دکمه مشاهده بیشتر */}
              <button 
                onClick={() => setIsExpanded(!isExpanded)} 
                className="inline-flex items-center text-red-500 font-bold text-xs mt-3 cursor-pointer select-none"
              >
                <span>{isExpanded ? 'مشاهده کمتر' : 'مشاهده بیشتر'}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth="2.5" 
                  stroke="currentColor" 
                  className={`w-4 h-4 mr-1 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* مجوزها و نمادهای الکترونیک */}
          <div className="w-full lg:w-auto flex items-center justify-center lg:justify-end gap-3 shrink-0 flex-wrap">
            <div className="w-[90px] h-[90px] flex items-center justify-center border border-neutral-200 rounded-lg p-2 bg-white">
              <img 
                src="https://www.digikala.com/statics/img/png/sapra.png" 
                alt="سامانه پایش مردمی" 
                className="max-w-full max-h-full object-contain" 
              />
            </div>
            <div className="w-[90px] h-[90px] flex items-center justify-center border border-neutral-200 rounded-lg p-2 bg-white">
              <img 
                src="https://www.digikala.com/statics/img/png/rezi.png" 
                alt="نشان ملی ثبت" 
                className="max-w-full max-h-full object-contain" 
              />
            </div>
            <div className="w-[90px] h-[90px] flex items-center justify-center border border-neutral-200 rounded-lg p-2 bg-white">
              <img 
                src="https://www.digikala.com/statics/img/png/kasbokar.png" 
                alt="کسب و کارهای مجازی" 
                className="max-w-full max-h-full object-contain" 
              />
            </div>
            <div className="w-[90px] h-[90px] flex items-center justify-center border border-neutral-200 rounded-lg p-2 bg-white">
              <img 
                src="https://trustseal.enamad.ir/logo.aspx?id=19077&Code=sScdOJOzhFxtcEqkjP7P" 
                alt="نماد اعتماد الکترونیک" 
                className="max-w-full max-h-full object-contain" 
              />
            </div>
          </div>
        </div>

        {/* کپی‌رایت */}
        <div className="flex text-xs text-neutral-400 text-center items-center flex-col justify-between border-t border-neutral-100 py-8 leading-6">
          <p>برای استفاده از مطالب دیجی‌کالا، داشتن «هدف غیرتجاری» و ذکر «منبع» کافیست. تمام حقوق اين وب‌سايت نیز برای شرکت نوآوران فن آوازه (فروشگاه آنلاین دیجی‌کالا) است.</p>
        </div>

      </div>

      {/* بخش جدید: لوگوی برندها و شرکای گروه دیجی‌کالا در انتهای فوتر */}
      <div className="w-full bg-neutral-100 border-t border-neutral-200 relative z-[999] lg:z-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center flex-wrap grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 lg:flex lg:flex-row">
          {partners.map((partner, index) => (
            <a 
              key={index}
              href={partner.href} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-5 grow flex items-center justify-center border-l border-b border-neutral-200/70 h-[64px] transition-colors hover:bg-neutral-200/40"
              title={partner.label}
            >
              <div role="img" aria-label={partner.label} className="h-5 flex items-center justify-center">
                <img 
                  className="max-w-full max-h-5 object-contain opacity-70 hover:opacity-100 transition-opacity" 
                  src={partner.src} 
                  height="20" 
                  alt={partner.label} 
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}