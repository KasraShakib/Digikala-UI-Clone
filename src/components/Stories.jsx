import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

// import required modules
import { FreeMode, Pagination } from 'swiper/modules';

export default function Stories() {
  // Reserved state for your future JSON-server data fetch
  const [stories, setStories] = useState([
    {
    id: 1,
    title: "نسل جدید هندزفری",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/4cf56df784c85c2e99b5d1641b22c667d4d9c97c_1783585809.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 2,
    title: "کیبورد گیمینگ اقتصاد...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/7db66db806ea488c7aecd06461c4efbb1b933231_1780349695.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 3,
    title: "روتر مخصوص گیمرا",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/ff68228c432f0b25ab8c1e73135b712034e3554a_1781985959.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 4,
    title: "بهترین مونوپولی",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/43903939d92198039b0990b89d1e5a20f0c42913_1777940036.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 5,
    title: "شارژر فندکی انکر مدل...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/5b5b75f01c79ce76f2c10a8a52710f1bad5d16d3_1781939582.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 6,
    title: "غول‌ترین استند لپ‌تاپ",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/08bac9e257806d00b0faaef8d3dd714551c9196f_1781075009.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 7,
    title: "انتزاعی استراتژیک",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/e98050de01f8a51466599d2758a5a93297b15360_1777939827.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 8,
    title: "این کیبورد خوراک حرف...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/8ca34bdd7e13d004692484865d6b6f374b1d2869_1779307070.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 9,
    title: "تکنولوژی، با این سشو...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/a56a8a3c0aad383ee1bbc4d46daec66d951ca685_1777498909.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 10,
    title: "ضدآفتاب فقط یک عدد S...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/c6ea30cf4f2f345fd29172dfcf11e3444c9efe62_1779537433.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 11,
    title: "راهنمای خرید روتر",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/59cd617abd2f4d266511d95073d6d4f9fb9496e8_1781166317.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 12,
    title: "ساخت نیمکت چوب و سیم...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/ac71f16505fff48b7971735d51cea6da06768cc7_1767415636.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 13,
    title: "ماوس بی سیم هیسکا",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/70ae446bbc214cd8b37a41e6f7132d7454c4d33e_1777499279.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 14,
    title: "روح پرینت کردم",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/61fb1eaadab9269bf07e7083097a0cc71a5d44a5_1766815225.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 15,
    title: "ساعت هوشمند مخصوص خا...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/527f008f360cc68c9ace9d4654746f46bba49111_1783545496.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 16,
    title: "گذرگاه جاسوسان",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/e76edc913a1ccc0a3f25214da312df13842c2aa2_1777296321.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 17,
    title: "بجنگ تا بجنگیم",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/d3981b9ca21a3a6813d7e366356bc8f5b1f51f11_1777287094.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 18,
    title: "بهترین ساعت کیسلکت!",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/12dac09d0a27e5b698e679d21a7750d827dcfb5a_1783725554.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 19,
    title: "گیره بسیار کوچک!",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/c166d262212ce4369e17139e55d746624bd1fcc6_1769600722.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  },
  {
    id: 20,
    title: "شارژر رومیزی برند ان...",
    img: "https://dkstatics-public.digikala.com/digikala-content-x-post-media/979079c2ae0a4c61f49c95dee58afbb174df19cc_1771917162.jpg?x-oss-process=image/resize,m_fill,h_115,w_115"
  }
  ]);

  return (
    <section className="hidden md:flex w-full py-6 bg-white" dir="rtl">
      <div className="w-full mx-auto px-4 max-w-334">
        <Swiper
          slidesPerView="auto" // Allows items to retain their custom widths seamlessly
          spaceBetween={20}
          freeMode={true}
          modules={[FreeMode]}
          className="mySwiper w-full py-2"
          breakpoints={{
            768: { spaceBetween: 16 },
            1024: { spaceBetween: 24 },
            1280: { spaceBetween: 24 },
          }}
        >
          {stories.map((story) => (
            <SwiperSlide key={story.id} className="!w-auto">
              <div className="flex flex-col items-center justify-center gap-2 text-center cursor-pointer select-none group w-[100px] lg:w-[115px]">
                {/* Outer Purple Border Ring Container */}
                <div className="w-[84px] h-[84px] lg:w-[92px] lg:h-[92px] rounded-full border-2 border-purple-700 p-[3px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-xs">
                  <img
                    src={story.img}
                    alt={story.title}
                    className="w-full h-full object-cover rounded-full bg-gray-100"
                  />
                </div>

                {/* Title */}
                <h2 className="font-medium text-xs text-gray-700 line-clamp-1 w-full px-1">
                  {story.title}
                </h2>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}