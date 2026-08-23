'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MallsGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      const scrollWidth = slider.scrollWidth - window.innerWidth;

      gsap.to(slider, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true, 
          scrub: 1, 
          end: () => "+=" + scrollWidth, 
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="h-screen bg-[#0a0a0a] overflow-hidden">
      <div 
        ref={sliderRef} 
        className="flex h-full w-max items-center px-10 gap-10"
      >
        {/* کارت گلس‌مورفیسم ارگ */}
        <div className="relative w-[85vw] md:w-[60vw] h-[70vh] rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 flex flex-col justify-end overflow-hidden group hover:bg-white/10 transition-all duration-500">
          <div className="absolute inset-0 flex items-center justify-center">
            <Image 
              src="/images/arg.png" 
              alt="Arg Mall" 
              fill 
              style={{ objectFit: 'contain' }} 
              className="p-10 opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-white text-4xl md:text-6xl font-bold mb-3 drop-shadow-lg">مجتمع تجاری ارگ</h2>
            <p className="text-gray-300 text-lg md:text-xl drop-shadow-md">تجربه خریدی مدرن در قلب تجریش</p>
          </div>
        </div>

        {/* کارت‌های موقت برای تست اسکرول */}
        <div className="relative w-[85vw] md:w-[60vw] h-[70vh] rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 flex flex-col justify-end">
          <h2 className="text-white text-4xl font-bold mb-3 text-white/50">مال بعدی...</h2>
        </div>
        <div className="relative w-[85vw] md:w-[60vw] h-[70vh] rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 flex flex-col justify-end">
          <h2 className="text-white text-4xl font-bold mb-3 text-white/50">مال بعدی...</h2>
        </div>
      </div>
    </section>
  );
}