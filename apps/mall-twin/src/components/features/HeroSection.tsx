'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import Character from './Character';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden">
      
      {/* متن‌های روی شیشه */}
      <div className="absolute top-20 z-10 text-center pointer-events-none">
        <h1 className="text-white text-5xl md:text-7xl font-bold mb-4 tracking-wider">Tehran Mall Twin</h1>
        <p className="text-gray-400 text-lg md:text-xl">مجله دیجیتال و راهنمای تعاملی خرید...</p>
      </div>

      {/* استودیوی سه‌بعدی ما */}
      <div className="relative w-full h-full max-w-7xl">
        <Canvas camera={{ position: [0, 2, 10], fov: 45 }}>
          
          {/* نورپردازی */}
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
          <Environment preset="city" /> {/* این یک انعکاس نوری جذاب روی لباس و مو ایجاد می‌کنه */}

          {/* بازیگر ما که تو فایل قبلی ساختیم */}
          <Character 
  position={[0, -3.5, 0]} 
  scale={[0.02, 0.01, 0.01]} 
  rotation={[0, Math.PI / 2, 0]} 
/>

          {/* کنترل با موس (فعلاً گذاشتم تا بتونی کاراکتر رو بچرخونی و تست کنی) */}
          <OrbitControls 
            enableZoom={false} 
            maxPolarAngle={Math.PI / 2} 
            minPolarAngle={Math.PI / 3} 
          />
        </Canvas>
      </div>

    </section>
  );
}