import React from 'react';

export default function Header() {
  return (
    <header 
      className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm"
      dir="rtl"
    >
      <div className="max-w-[1600px] mx-auto px-4 py-3 flex flex-col gap-4">
        
        {/* Top Part: Search Bar + Auth */}
        <div className="w-full flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="h-[30px] hidden lg:flex items-center">
            <a href="/" className="flex items-center">
              <img
                src="https://www.digikala.com/brand/full-horizontal.svg"
                alt="Digikala Logo"
                className="h-[30px]"
              />
            </a>
          </div>

          {/* Search Container */}
          <div className="grow max-w-3xl">
            <div className="relative w-full h-11 bg-gray-100 rounded-lg flex items-center px-3 gap-2 border border-transparent focus-within:border-gray-300 focus-within:bg-white transition-all duration-200">
              
              {/* Search Icon */}
              <div className="flex items-center text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.6725 16.6412L21 21M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Input placeholder simulation */}
              <div className="flex items-center gap-1.5 text-sm select-none text-gray-400">
                <span className="hidden lg:flex font-light">جستجو</span>
                <span className="flex lg:hidden font-light">جستجو در</span>
                <svg width="55" height="14" viewBox="0 0 182 49" fill="currentColor" className="flex lg:hidden text-red-500">
                  <path d="M171.191 10.5L161.311 10.48C160.911 10.48 160.531 10.64 160.241 10.92L157.631 13.53C157.351 13.81 157.191 14.2 157.191 14.6V16.13C157.191 16.87 157.791 17.47 158.531 17.47H172.581C173.731 17.47 174.661 18.4 174.661 19.55V29.32C174.661 30.47 173.731 31.4 172.581 31.4H167.211C167.201 31.4 167.181 31.4 167.171 31.4H158.571C157.811 31.4 157.191 32.02 157.191 32.78V36.98C157.191 37.74 157.811 38.36 158.571 38.36H171.191C176.961 38.36 181.641 33.68 181.641 27.91V20.92C181.641 15.15 176.961 10.48 171.191 10.48" fill="#ED1944" />
                  <path d="M6.99086 27.1C7.19086 27.66 7.72087 28.03 8.32087 28.03H12.6609C13.6309 28.03 14.3009 27.07 13.9709 26.17L7.00087 7.92001C6.80087 7.37001 6.27087 7 5.68087 7H1.38086C0.430864 7 -0.239131 7.95001 0.0808688 8.85001L6.99086 27.12V27.1Z" fill="#ED1944" />
                  <path d="M127.891 41.95H123.521C122.791 41.95 122.211 42.5399 122.211 43.2599V47.6299C122.211 48.3499 122.801 48.9399 123.521 48.9399H127.891C128.621 48.9399 129.201 48.3499 129.201 47.6299V43.2599C129.201 42.5399 128.611 41.95 127.891 41.95Z" fill="#ED1944" />
                  <path d="M152.301 41.95H141.051C140.291 41.95 139.681 42.5599 139.681 43.3199V47.5699C139.681 48.3299 140.291 48.9399 141.051 48.9399H152.301C153.061 48.9399 153.671 48.3299 153.671 47.5699V43.3199C153.671 42.5599 153.061 41.95 152.301 41.95Z" fill="#ED1944" />
                  <path d="M62.9008 10.49H60.0108L69.5808 1.39C70.0708 0.859999 69.7008 0 68.9708 0H61.8908C61.3408 0 60.8108 0.220006 60.4208 0.600006L45.6908 15.12C44.8208 15.99 45.4408 17.48 46.6708 17.48H62.9508C64.8308 17.48 66.3608 19.1 66.3608 20.98V31.47L40.4208 31.45C39.2808 31.45 38.3608 30.53 38.3608 29.39V8.37001C38.3608 7.61001 37.7508 7 36.9908 7H32.8308C32.0708 7 31.4608 7.61001 31.4608 8.37001L31.4908 28.54C31.7608 34.01 36.2708 38.36 41.8008 38.36L71.8908 38.38C72.6508 38.38 73.2608 37.77 73.2608 37.01L73.2108 20.67C73.0208 15.12 68.4808 10.5 62.8908 10.5" fill="#ED1944" />
                  <path d="M26.6009 6.98999H22.4409C21.6809 6.98999 21.0709 7.59999 21.0709 8.35999V29.49C21.0709 30.63 20.1509 31.56 19.0109 31.56L4.18086 31.54C3.78086 31.54 3.40086 31.7 3.12086 31.98L0.450859 34.52C0.170859 34.8 0.0108643 35.19 0.0108643 35.59V37.12C0.0108643 37.86 0.610861 38.46 1.35086 38.46H17.6409C23.1809 38.46 27.6809 34.11 27.9509 28.64L27.9809 8.35999C27.9809 7.59999 27.3709 6.98999 26.6109 6.98999" fill="#ED1944" />
                  <path d="M153.641 28.46L153.671 18.85C153.671 18.09 153.051 17.47 152.291 17.47H148.081C147.321 17.47 146.701 18.09 146.701 18.85V29.32C146.701 30.47 145.761 31.41 144.611 31.41H129.231V20.94C129.231 14.19 124.391 10.49 118.741 10.49H108.871C108.471 10.49 108.091 10.65 107.801 10.93L105.191 13.54C104.911 13.82 104.751 14.21 104.751 14.61V16.14C104.751 16.88 105.351 17.48 106.091 17.48H120.141C121.291 17.47 122.231 18.4 122.231 19.56L122.261 31.42L99.1509 31.47C98.3809 31.47 97.7609 32.09 97.7609 32.86V37.08C97.7609 37.85 98.3809 38.47 99.1509 38.47H104.761V39.89C104.761 41.04 103.821 41.98 102.671 41.98H85.6709C84.6309 41.97 83.7909 41.13 83.7809 40.08V25.87C83.7809 25.1 83.1509 24.49 82.3809 24.49H78.1709C77.4109 24.49 76.7909 25.11 76.7909 25.87L76.8109 38.49C76.7909 45.46 80.2809 48.95 87.2709 48.95H101.411C107.611 48.95 111.741 44.98 111.741 38.46H127.851C128.621 38.46 129.241 37.84 129.241 37.07V34.9L129.261 34.92L132.321 38.05C132.581 38.31 132.931 38.46 133.291 38.46H143.231C148.831 38.46 153.391 33.99 153.671 28.46" fill="#ED1944" />
                </svg>
              </div>

              {/* Right/Left-aligned Camera Search Icon */}
              <button className="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 text-[#7F53EF] hover:opacity-80 transition-opacity">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M2 13.3636C2 10.2994 2 8.76721 2.74902 7.6666C3.07328 7.19014 3.48995 6.78104 3.97524 6.46268C4.69555 5.99013 5.59733 5.82123 6.978 5.76086C7.63685 5.76086 8.20412 5.27068 8.33333 4.63636C8.52715 3.68489 9.37805 3 10.3663 3H13.6337C14.6219 3 15.4728 3.68489 15.6667 4.63636C15.7959 5.27068 16.3631 5.76086 17.022 5.76086C18.4027 5.82123 19.3044 5.99013 20.0248 6.46268C20.51 6.78104 20.9267 7.19014 21.251 7.6666C22 8.76721 22 10.2994 22 13.3636C22 16.4279 22 17.9601 21.251 19.0607C20.9267 19.5371 20.51 19.9462 20.0248 20.2646C18.9038 21 17.3433 21 14.2222 21H9.77778C6.65675 21 5.09624 21 3.97524 20.2646C3.48995 19.9462 3.07328 19.5371 2.74902 19.0607C2.53746 18.7498 2.38566 18.4045 2.27673 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M19 10H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Actions Panel Wrapper */}
          <div className="flex items-center gap-4 lg:mr-auto">
            {/* Notification Button */}
            <button className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 17V18C9 18.394 9.0776 18.7841 9.22836 19.1481C9.37913 19.512 9.6001 19.8427 9.87868 20.1213C10.1573 20.3999 10.488 20.6209 10.8519 20.7716C11.2159 20.9224 11.606 21 12 21C12.394 21 12.7841 20.9224 13.1481 20.7716C13.512 20.6209 13.8427 20.3999 14.1213 20.1213C14.3999 19.8427 14.6209 19.512 14.7716 19.1481C14.9224 18.7841 15 18.394 15 18V17M18 9C18 12 20 17 20 17H4C4 17 6 13 6 9C6 5.732 8.732 3 12 3C15.268 3 18 5.732 18 9Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Sign In (Person) Button */}
            <button className="hidden lg:flex p-1 text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </button>

            {/* Shopping Cart Button */}
            <button className="hidden lg:flex p-1 text-gray-600 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Joint Container Row */}
        <div className="w-full flex items-center justify-between gap-4 border-t border-gray-100 pt-2">
          
          {/* Links Sub-Navbar */}
          <nav className="hidden lg:flex items-center gap-5 text-sm text-gray-600 font-medium">
            <a href="#" className="flex items-center gap-1.5 font-bold text-gray-800">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
              <span>دسته‌بندی کالاها</span>
            </a>

            <span className="text-gray-300 select-none">|</span>

            <a href="#" className="flex items-center gap-1">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7.5l6 9m-6 0h.008v.008H9V16.5zm6-9h.008v.008H15V7.5z" />
              </svg>
              <span>شگفت‌انگیزها</span>
            </a>

            <a href="#" className="flex items-center gap-1">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              <span>سوپرمارکت</span>
            </a>

            <a href="#" className="flex items-center gap-1">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-10.5v10.5" />
              </svg>
              <span>طلا و نقره دیجیتال</span>
            </a>

            <a href="#" className="flex items-center gap-1">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
              </svg>
              <span>پرفروش‌ترین‌ها</span>
            </a>

            <a href="#" className="flex items-center">
              <span>دیجی استایل</span>
            </a>

            <span className="text-gray-300 select-none">|</span>

            <a href="#" className="flex items-center text-gray-500">
              <span>در دیجی‌کالا بفروشید!</span>
            </a>
          </nav>

          {/* Location Picker Widget */}
          <div className="flex items-center justify-end">
            <button className="flex items-center gap-2 text-gray-700 hover:text-red-500 transition-colors group py-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-800 group-hover:text-red-500 transition-colors">
                <path d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xs font-medium tracking-tight">انتخاب استان و شهر</span>
              <svg width="10" height="10" viewBox="0 0 1024 1024" fill="currentColor" className="text-gray-500 group-hover:text-red-500 transition-colors transform rotate-180">
                <path d="M768 903.232l-50.432 56.768L256 512l461.568-448 50.432 56.768L364.928 512z" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}