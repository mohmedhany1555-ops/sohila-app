"use client";
import React from 'react';
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const scienceBg = "https://img.freepik.com/free-vector/hand-drawn-science-education-background_23-2148499325.jpg";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-sky-100 font-sans" dir="rtl">
      
      {/* 1. الخلفية */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${scienceBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/20 via-transparent to-indigo-900/40 opacity-80"></div>
      </div>

      {/* 2. المحتوى الأمامي */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-6">
        
        {/* المربع الرئيسي - تأثير نيون خارق عند الـ Hover */}
        <div className="bg-white/60 backdrop-blur-xl px-8 py-10 md:px-12 md:py-12 rounded-[60px] border-2 border-white/50 shadow-2xl max-w-2xl w-full relative flex flex-col items-center transition-all duration-700 
          hover:shadow-[0_0_80px_rgba(37,99,235,0.9)] 
          hover:border-blue-400 
          hover:bg-white/70
          group cursor-default"
        >
          
          {/* تأثير ضوئي إضافي خلف الصورة عند التحويم */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-500/0 rounded-full blur-[50px] transition-all duration-700 group-hover:bg-blue-500/40 -z-10"></div>

          {/* الصورة الشخصية */}
          <div className="mb-6 transition-transform duration-500 group-hover:scale-110">
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden ring-4 ring-blue-400/40 group-hover:ring-blue-500 transition-all">
              <img 
                src="https://i.ibb.co/JWjW27F3/image.png" 
                className="w-full h-full object-cover scale-110"
                alt="ميس سُهيله هاني"
              />
            </div>
          </div>

          {/* شريط المعلومات */}
          <div className="flex gap-3 mb-6">
            <span className="bg-yellow-400/90 text-blue-900 px-4 py-1 rounded-full font-bold text-xs md:text-sm border border-white shadow-md">
                الصف الرابع الابتدائي 🎒
            </span>
            <span className="bg-green-500/90 text-white px-4 py-1 rounded-full font-bold text-xs md:text-sm border border-white shadow-md">
                مادة العلوم 🧪
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-blue-900 mb-4 drop-shadow-md text-center leading-tight transition-colors duration-500 group-hover:text-blue-700">
            منصة سُهيله التعليمية
          </h1>
          
          <p className="text-lg md:text-xl text-blue-800 mb-8 font-bold text-center">
            رحلة استكشافية ممتعة في عالم العلوم مع <br/> 
            <span className="text-pink-600 transition-colors duration-500 group-hover:text-pink-500">ميس سُهيله هاني</span> 
          </p>
          
          {/* الأزرار */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
            <button 
              onClick={() => router.push('/subjects')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-3xl font-black text-xl transition-all shadow-[0_6px_0_rgb(194,65,12)] active:translate-y-1 active:shadow-none hover:scale-105"
            >
              ابدأ المغامرة 🚀
            </button>
            
            <button 
              onClick={() => router.push('/about')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-3xl font-black text-xl transition-all shadow-[0_6px_0_rgb(30,58,138)] active:translate-y-1 active:shadow-none hover:scale-105"
            >
              عن المنصة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}