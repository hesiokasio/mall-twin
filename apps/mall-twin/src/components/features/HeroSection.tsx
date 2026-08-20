'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const mallRef = useRef(null);

  useEffect(() => {
    // منطق انیمیشن‌های ورود به سایت (GSAP)
    gsap.fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' });
    gsap.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
    gsap.fromTo(mallRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1.5, delay: 0.6, ease: 'expo.out' });
  }, []);

  return (
    <section className="flex flex-col items-center justify-center min-h-screen w-full relative z-10">
      <div className="text-center mt-10">
        <h1 ref={titleRef} className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          Tehran Mall Twin
        </h1>
        <p ref={subtitleRef} className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto">
          مجله دیجیتال و راهنمای تعاملی خرید از مال‌های تهران. اسکرول کنید تا وارد شوید...
        </p>
      </div>

      {/* این همون کادر شیشه‌ایه که بعداً طرح لاین‌آرت پاساژ میاد داخلش */}
      <div 
        ref={mallRef} 
        className="mt-12 w-[80vw] h-[50vh] border border-gray-800 rounded-[2rem] bg-gray-900/40 backdrop-blur-md flex items-center justify-center shadow-2xl"
      >
        <p className="text-gray-500 animate-pulse text-lg tracking-widest">
          [ گرافیک Line-Art پاساژ ]
        </p>
      </div>
    </section>
  );
}