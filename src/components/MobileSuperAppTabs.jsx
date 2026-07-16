import React, { useState, useEffect } from 'react';

export default function MobileSuperAppTabs() {
  const [activeTab, setActiveTab] = useState('digikala');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    {
      id: 'units',
      title: 'سرویس‌ها',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/4f1a58293164d31b1a3cf1ef41f6ba4ba4fa4087_1739791745.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'campaign',
      title: 'جام جهانی',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/435607449f8d812981e316c39fdc37c974aefa6f_1781527723.gif?x-oss-process=image/resize,w_300/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'digikala',
      title: 'دیجی‌کالا',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/a0d63d0f97e2d776150f65a5ca5aa32b36c8c69c_1779804168.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#E40138',
    },
    {
      id: 'jet',
      title: '۴۵ دقیقه‌ای',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/13015d6a1e8a9e4464a6ceb32750299a79249ee6_1782829070.gif?x-oss-process=image/resize,w_300/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'gold',
      title: 'طلا و نقره',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/3c83e0f76591aa2efa42e33448c7cab59a1208cb_1779805075.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'supermarket',
      title: 'سوپرمارکت',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/e2812cfdd41b5dc2ff449006154ba3f938d82644_1779805098.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'dkstyle',
      title: 'استایل',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/d556c0c053d0b1ddd8e3bedc0994da0994a06da8_1782388353.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#000000',
    },
    {
      id: 'fintech',
      title: 'اعتبار خرید',
      icon: 'https://dkstatics-public.digikala.com/superapp-file/7ae7902fbc209de7d80e79e1e465bf9f8840aec0_1763738479.png?x-oss-process=image/resize,w_300/quality,q_90/format,webp',
      activeColor: '#000000',
    },
  ];

  return (
    <div className="w-full lg:hidden border-b border-neutral-100 bg-white sticky top-0 z-50 transition-all duration-300">
      {/* اضافه کردن پس‌زمینه خاکستری ملایم به کانتینر ناوبری */}
      <nav 
        className={`flex items-center gap-1.5 overflow-x-auto scroll-smooth px-3 select-none transition-all duration-300 bg-neutral-50/80 m-1.5 rounded-xl ${
          isScrolled ? 'py-1' : 'py-1.5'
        }`}
        style={{
          direction: 'rtl',
          scrollbarWidth: 'none', 
          msOverflowStyle: 'none',
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          nav::-webkit-scrollbar {
            display: none;
          }
        `}} />

        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              // اضافه کردن استایل پس‌زمینه برای دکمه‌های غیرفعال جهت تفکیک بهتر از یکدیگر
              className={`flex flex-col items-center justify-center shrink-0 min-w-[72px] rounded-lg transition-all duration-300 ease-in-out overflow-hidden relative ${
                isScrolled ? 'h-[36px]' : 'h-[64px]'
              }`}
              style={{
                backgroundColor: isActive ? tab.activeColor : '#ffffff',
                border: isActive ? 'none' : '1px solid #f5f5f5',
                boxShadow: isActive ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
              }}
            >
              {isActive && (
                <div 
                  className="w-full h-[3px] absolute top-0 left-0 transition-all duration-300" 
                  style={{ backgroundColor: tab.activeColor, filter: 'brightness(1.1)' }}
                />
              )}

              {/* کانتینر آیکون */}
              <div 
                className={`flex items-center justify-center transition-all duration-300 ease-in-out overflow-hidden ${
                  isScrolled ? 'h-0 opacity-0 scale-50 mb-0' : 'h-8 opacity-100 scale-100 mb-1 mt-2'
                }`}
              >
                <img
                  src={tab.icon}
                  alt={tab.title}
                  className="w-8 h-8 object-contain"
                  loading="lazy"
                />
              </div>

              {/* عنوان تب */}
              <span 
                className={`text-[10px] font-bold w-full text-center transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-neutral-700'
                } ${isScrolled ? 'pb-0' : 'pb-1'}`}
              >
                {tab.title}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}