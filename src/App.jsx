import React from "react";
import Header from "./components/Header";
import Stories from "./components/Stories";
import MainBanner from "./components/MainBanner";
import FirstOption from "./components/FirstOptions";
import AmazingBar from "./components/AmazingBar";
import AmazingMarket from "./components/Market";
import AdBanners from "./components/AdBanners";
import CategoryGrid from "./components/CategoryGrid";
import DoubleBanners from "./components/DoubleBanners";
import PopularBrands from "./components/PopularBrands";
import HotTrends from "./components/HotTrends";
import Footer from "./components/Footer";
import ProductSlider from "./components/ProductSlider";
import ThreeHourDeliverySection from "./components/ThreeHourDeliverySection";
import DesktopYogaBar from "./components/DesktopYogaBar";
import BottomBanner from "./components/BottomBanner";
import BlogSection from "./components/BlogSection";
import MobileSuperAppTabs from "./components/MobileSuperAppTabs";
import TopBanner from "./components/TopBanner";

import {
  weekendBanners,
  springPartnershipBanners,
  techBanners,
  householdBanners,
} from "../src/data/BannersData";
import {
  homeConsoleGamesSlider,
  phoneCoversSliderData,
  neonLightsSliderData,
} from "../src/data/SlidersData";
import { 
  desktopYogaBarData, 
  personalizedYogaData,
} from "./data/yogaData";

function App() {
  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-red-500 selection:text-white">
      {/* Dynamic Header Component */}
      <TopBanner />
      <div className="sticky top-0 z-50 w-full bg-white shadow-sm">
        <MobileSuperAppTabs />
        <Header />
      </div>
      <Stories />
      <MainBanner />
      <FirstOption />
      <AmazingBar />
      <AdBanners items={weekendBanners} />
      <ThreeHourDeliverySection />
      <AmazingMarket />
      <AdBanners items={springPartnershipBanners} />
      <CategoryGrid />

      {/* Double Banners now have access to their component and data */}
      <DoubleBanners banners={techBanners} />
      <PopularBrands />
      <ProductSlider data={homeConsoleGamesSlider} />
      <DoubleBanners banners={householdBanners} />
      <DesktopYogaBar data={desktopYogaBarData} />
      <ProductSlider data={phoneCoversSliderData} />
      <ProductSlider data={neonLightsSliderData} />

      <BottomBanner />
      <HotTrends />
      <DesktopYogaBar data={personalizedYogaData} />
      <BlogSection />
      <Footer />

      {/* Quick Minimal Footer */}
      <footer
        className="bg-white mt-10 border-t border-gray-200 py-4 text-center text-xs text-gray-400"
        dir="rtl"
      >
        Designed By K.Shakib
      </footer>
    </div>
  );
}

export default App;
