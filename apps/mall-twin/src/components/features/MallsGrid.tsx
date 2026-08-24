import React from 'react';

export default function MallsGrid() {
  // یک آرایه موقت برای اینکه کدهای تکراری ننویسیم
  const malls = [
    { name: "مجتمع ارگ تجریش", rating: "4.9", location: "تهران، تجریش", stores: "۱۲۷ فروشگاه", type: "مد و پوشاک" },
    { name: "پالادیوم", rating: "4.8", location: "تهران، زعفرانیه", stores: "۱۵۰ فروشگاه", type: "لوکس و برند" },
    { name: "ایران مال", rating: "4.7", location: "تهران، چیتگر", stores: "۵۰۰+ فروشگاه", type: "تفریحی و خرید" },
    { name: "اپال", rating: "4.9", location: "تهران، سعادت‌آباد", stores: "۲۰۰ فروشگاه", type: "لایف‌استایل" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {malls.map((mall, index) => (
        <div key={index} className="bg-[#111] border border-white/5 rounded-2xl overflow-hidden group hover:border-white/10 transition-colors duration-500 cursor-pointer flex flex-col h-[400px]">
          
          {/* جایگاه تصویر/لاین‌آرت */}
          <div className="flex-1 border-b border-white/5 p-6 relative flex items-center justify-center">
            <div className="w-[80%] h-[60%] border border-[#333] group-hover:border-[#cda47b]/40 transition-colors rounded-xl"></div>
          </div>
          
          {/* اطلاعات کارت */}
          <div className="p-6">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-serif text-xl text-[#f4f4f0]" dir="rtl">{mall.name}</h3>
              <span className="text-[#cda47b] text-sm">{mall.rating} ★</span>
            </div>
            <p className="text-[#666] text-xs mb-6 text-right" dir="rtl">📍 {mall.location}</p>
            
            <div className="flex justify-between items-center text-[#555] text-xs pt-4 border-t border-white/5" dir="rtl">
              <span>{mall.stores}</span>
              <span className="tracking-widest">{mall.type}</span>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
}