"use client";
import "./globals.css";
import React from 'react';
import { useRouter } from "next/navigation";

export default function RootLayout({ children }) {
  const router = useRouter();

  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>منصة سُهيله التعليمية</title>
      </head>
      <body className="relative min-h-screen w-full overflow-x-hidden bg-[#00bcd4] m-0 p-0 font-sans">
        
        {/* الخلفية الثابتة */}
        <div className="fixed inset-0 bg-gradient-to-br from-[#4dd0e1] via-[#00bcd4] to-[#006064] -z-10"></div>

        {/* الهيدر */}
        <header className="sticky top-0 z-50 w-full bg-white/10 backdrop-blur-md border-b border-white/20 shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            
            {/* اللوجو الشخصي */}
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => router.push('/')}
            >
              <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm group-hover:scale-110 transition-transform">
                <img 
                  src="https://i.ibb.co/JWjW27F3/image.png" 
                  alt="Suhaila Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-white font-black text-xl md:text-2xl tracking-tight">
                منصة سهيلة
              </span>
            </div>

            {/* أزرار التنقل الأربعة - اتأكدي إنهم كلهم هنا */}
            <nav className="flex items-center gap-1 md:gap-3">
              <button onClick={() => router.push('/')} className="text-white font-bold px-3 py-2 hover:bg-white/20 rounded-lg text-xs md:text-base transition-all">
                الرئيسية
              </button>
              
              <button onClick={() => router.push('/subjects')} className="text-white font-bold px-3 py-2 hover:bg-white/20 rounded-lg text-xs md:text-base transition-all">
                الموضوعات
              </button>
              
              <button onClick={() => router.push('/contact')} className="text-white font-bold px-3 py-2 hover:bg-white/20 rounded-lg text-xs md:text-base transition-all">
                تواصل معنا
              </button>
              
              <button 
                onClick={() => router.push('/exam')} 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-black px-3 py-2 md:px-5 md:py-2 rounded-xl text-xs md:text-base shadow-lg hover:brightness-110 active:scale-95 transition-all border border-yellow-200"
              >
                الاختبار 🏆
              </button>
            </nav>

          </div>
        </header>

        {/* المحتوى */}
        <main className="relative z-10 w-full">
          {children}
        </main>

      </body>
    </html>
  );
}