import React from 'react';
import Header from '../components/layout/Header';
import MallsGrid from '../components/features/MallsGrid';
import HeroSplit from '../components/features/HeroSplit';

export default function Home() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#f4f4f0] font-sans selection:bg-[#cda47b] selection:text-black">
      
      {/* هدر سایت */}
      <Header />
      <HeroSplit />

      {/* محتوای اصلی صفحه */}
      <main className="max-w-[1600px] mx-auto px-8 md:px-12 pt-20 pb-24">
        
        {/* بخش تایپوگرافی (چون فقط تو این صفحه است، همینجا می‌نویسیمش) */}
        <div className="mb-20 max-w-3xl" dir="rtl">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[#cda47b] text-xs tracking-widest">مقاصد برگزیده</span>
            <div className="w-8 h-[1px] bg-[#cda47b]"></div>
          </div>
          
          <h1 className="text-5xl md:text-7xl leading-[1.2] mb-8 text-[#f4f4f0] font-light">
            کشف بهترین مقاصد <br />
            <span className="italic text-[#cda47b] font-serif">خرید</span> در تهران.
          </h1>
          
          <p className="text-[#888] text-lg max-w-xl leading-relaxed">
            بررسی مال‌های برتر، نقشه‌های تعاملی، فروشگاه‌های دست‌چین شده و کالکشن‌های اختصاصی — همه در یک پلتفرم.
          </p>
        </div>

        {/* گرید مال‌ها */}
        <MallsGrid />

      </main>
    </div>
  );
}