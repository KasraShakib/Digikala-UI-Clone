import React from 'react';

export default function DoubleBanners({ banners }) {
  if (!banners || banners.length !== 2) {
    return null; // Ensure we always have exactly 2 banners
  }

  return (
    <section className="max-w-334 mx-auto w-full py-4" dir="rtl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {banners.map((banner, index) => (
          <a
            key={index}
            href={banner.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 ease-out"
            aria-label={banner.title}
          >
            <div className="w-full aspect-[2.4/1] md:aspect-[3.1/1] lg:aspect-[3.6/1] overflow-hidden bg-neutral-100">
              <img
                className="w-full h-full object-cover inline-block"
                src={banner.image}
                alt={banner.title}
                title={banner.title}
                loading="lazy"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}