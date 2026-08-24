import React from 'react';
import { Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 md:px-12 py-6 border-b border-white/5">
      <div className="flex items-center gap-3">
        <span className="font-serif text-2xl tracking-widest text-[#f4f4f0]">TEHRAN MALL</span>
        <span className="text-[#666] text-xs uppercase tracking-[0.2em] ml-2 hidden md:block">| Digital Navigator</span>
      </div>
      
      <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
        <input 
          type="text" 
          placeholder="جستجوی مال‌ها، برندها و دسته‌بندی‌ها..." 
          className="w-full bg-[#141414] border border-[#222] rounded-full py-2.5 pl-12 pr-6 text-sm text-[#ccc] focus:outline-none focus:border-[#444] transition-colors text-right"
          dir="rtl"
        />
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[#666] text-sm hidden md:block">۴ مقصد جذاب</span>
        <button className="w-10 h-10 rounded-full bg-[#141414] border border-[#222] flex items-center justify-center hover:bg-[#222] transition-colors">
          <span className="text-xl">⚙</span>
        </button>
      </div>
    </header>
  );
}