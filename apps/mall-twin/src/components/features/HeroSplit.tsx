'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react'; // مطمئن شو نصب داری (npm i lucide-react)

export default function HeroSplit() {
  return (
    <section className="relative w-full h-[90vh] md:h-screen flex flex-col md:flex-row bg-[#F7F6F2] overflow-hidden">
      
      {/* 1. نیمه راست (اطلاعات و تایپوگرافی) */}
      <div className="w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-20 lg:px-32 z-10 relative">
        
        {/* تگ‌های ظریف بالای تیتر */}
        <div className="flex items-center gap-4 text-xs tracking-[0.2em] uppercase text-gray-500 mb-8 font-light">
          <span>پاییز / زمستان ۲۰۲۶</span>
          <span className="w-8 h-[1px] bg-gray-300"></span>
          <span>فصل جدید</span>
        </div>

        {/* تیتر اصلی (فونت سریف و درشت) */}
        <h1 className="font-serif text-6xl md:text-[5.5rem] lg:text-[7rem] leading-[1.1] text-[#1a1a1a] mb-8 font-normal tracking-tight" dir="rtl">
          کالکشن <br />
          <span className="italic font-light">پاییزی.</span>
        </h1>

        {/* توضیحات مینیمال */}
        <p className="text-gray-500 text-sm md:text-base font-light leading-relaxed max-w-md mb-12" dir="rtl">
          کشف قطعات دست‌چین شده از برترین برندهای مال‌های تهران — در یک مقصد شیک و یکپارچه.
        </p>

        {/* دکمه‌ها (فراخوان به عمل) */}
        <div className="flex items-center gap-8" dir="rtl">
          <button className="group flex items-center justify-between gap-6 bg-[#1a1a1a] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#333] transition-all duration-300">
            <span>خرید کالکشن</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </button>
          
          <button className="text-xs tracking-widest uppercase text-gray-500 border-b border-gray-300 pb-1 hover:text-gray-900 hover:border-gray-900 transition-colors">
            مشاهده همه
          </button>
        </div>

        {/* آمار ظریف پایین (اختیاری ولی به شدت لوکس) */}
        <div className="absolute bottom-12 left-8 md:left-20 lg:left-32 flex gap-12 border-t border-gray-200 pt-6">
          <div className="flex flex-col">
             <span className="font-serif text-3xl text-[#1a1a1a]">+۲۰۰</span>
             <span className="text-[10px] tracking-widest uppercase text-gray-400 mt-1">برند</span>
          </div>
          <div className="flex flex-col">
             <span className="font-serif text-3xl text-[#1a1a1a]">+۱۴k</span>
             <span className="text-[10px] tracking-widest uppercase text-gray-400 mt-1">محصول</span>
          </div>
        </div>

      </div>

      {/* 2. نیمه چپ (تصویر بزرگ و فضاسازی) */}
      <div className="hidden md:block w-full md:w-1/2 h-full relative bg-[#EAE8E3]">
        {/* جایگاه عکس. برای تست یک گرادیانت نرم گذاشتم، اما اینجا باید یه عکس کات‌آوت یا مدل با بک‌گراند حذف شده بیاد */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#e3e1db] to-[#f4f3f0]"></div>
        
        {/* عکس مدل / محصول */}
        <div className="absolute inset-0 flex items-end justify-center pb-0 group">
           {/* این Div نقش یک عکس Placeholder رو بازی میکنه تا عکس واقعی مدل رو بزاری */}
           <div className="w-[80%] h-[90%] bg-stone-300/40 rounded-t-[4rem] flex flex-col items-center justify-center text-stone-500 border border-stone-200/50 shadow-2xl transition-transform duration-[1.5s] group-hover:scale-105 origin-bottom">
               <span className="font-light text-lg tracking-widest">تصویر مدل/کالکشن</span>
           </div>
        </div>

        {/* تگ کوچیک و شیک روی عکس (مثل طرح فیگما) */}
        <div className="absolute bottom-12 right-12 bg-[#F7F6F2]/90 backdrop-blur-sm px-6 py-4 shadow-lg flex flex-col">
           <span className="text-[10px] tracking-widest uppercase text-gray-500 mb-1">فروشگاه ویژه</span>
           <span className="font-serif text-lg text-[#1a1a1a]">AW26 Collection</span>
        </div>
      </div>

    </section>
  );
}