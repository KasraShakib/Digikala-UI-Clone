// src/components/AdBanners.jsx
import React from "react";

export default function AdBanners({ items }) {
  // Safety guard: if no data is passed, don't break the app, just render nothing
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full my-6 max-w-334 mx-auto" dir="rtl">
      {/* 
        GRID LOGIC:
        - grid-cols-2: 2 columns on mobile/tablet (forms a 2x2 grid)
        - lg:grid-cols-4: 4 columns on desktop (switches to 1x4 layout)
        - gap-3 lg:gap-4: Native gutters between banners
      */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {items.map((banner) => {
          // SAFE CHECKS: Dynamically handle either key name format safely
          const bannerImg = banner.image || banner.img || "";
          const bannerLink = banner.link || banner.href || "#";
          
          // Generate the webp source safely only if we have an image URL
          const webpSrcSet = bannerImg 
            ? `${bannerImg}${bannerImg.includes('?') ? '&' : '?'}x-oss-process=image/format,webp` 
            : "";

          return (
            <a
              key={banner.id}
              href={bannerLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full relative rounded-2xl overflow-hidden group/banner shadow-xs hover:shadow-md transition-all duration-300"
              aria-label={banner.title}
            >
              {/* 
                SIZING LOGIC:
                - aspect-[3/2] forces a ratio of 1.5 (similar to 177:116)
                - object-cover handles different source dimensions without squishing the graphic
              */}
              <div className="w-full aspect-[3/2] overflow-hidden rounded-2xl">
                <picture>
                  {webpSrcSet && (
                    <source 
                      type="image/webp" 
                      srcSet={webpSrcSet} 
                    />
                  )}
                  <img
                    src={bannerImg}
                    alt={banner.title}
                    title={banner.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/banner:scale-[1.03]"
                    loading="lazy"
                  />
                </picture>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}