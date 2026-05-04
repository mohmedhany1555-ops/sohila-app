"use client";
import React from 'react';
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  const scienceBg = "https://img.freepik.com/free-vector/hand-drawn-science-education-background_23-2148499325.jpg";

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-sky-100 font-sans pb-10" dir="rtl">
      
      {/* 1. الخلفية الثابتة */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${scienceBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/30 via-transparent to-indigo-900/40"></div>
      </div>

      {/* 2. المحتوى */}
      <div className="relative z-10 flex flex-col items-center pt-24 px-6">
        
        {/* الكارت الشفاف الصغير الشيك */}
        <div className="bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-[50px] border-b-8 border-r-8 border-blue-500 shadow-2xl max-w-3xl w-full text-right relative">
          
          {/* الصورة الشخصية مصغرة في الجنب */}
          <div className="absolute -top-12 right-10">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-xl overflow-hidden ring-4 ring-blue-500/20">
              <img 
                src="https://i.ibb.co/JWjW27F3/image.png" 
                className="w-full h-full object-cover"
                alt="ميس سُهيله"
              />
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-blue-900 mb-8 mt-8">
            عن منصة ميس <span className="text-pink-600">سُهيله</span> هاني
          </h1>

          <div className="space-y-6 text-lg md:text-xl text-blue-900 font-bold leading-relaxed">
            <p className="bg-blue-500/10 p-4 rounded-2xl border-r-4 border-blue-500">
              🌟 <span className="text-blue-700">هدفنا:</span> تحويل مادة العلوم لمغامرة ممتعة بنعيشها كل يوم، وتبسيط المنهج لطلابنا الأبطال في الصف الرابع الابتدائي.
            </p>

            <p className="bg-pink-500/10 p-4 rounded-2xl border-r-4 border-pink-500">
              🧪 <span className="text-pink-700">بنميز بإيه؟</span> بنشرح المعلومة بالصور والرسومات الكرتونية عشان تثبت في خيالك من غير تعقيد ولا حفظ ممل.
            </p>

            <p className="bg-yellow-500/10 p-4 rounded-2xl border-r-4 border-yellow-500">
              🍎 <span className="text-yellow-700">رحلتنا:</span> هنبدأ مع بعض نكتشف أسرار الجهاز الهضمي وباقي أجهزة جسمنا العجيبة بأسلوب ميس سُهيله المميز.
            </p>
          </div>

          {/* زر العودة للرئيسية */}
          <div className="mt-10 flex justify-center">
            <button 
              onClick={() => router.push('/')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-black text-xl transition-all shadow-lg active:scale-95"
            >
              رجوع للرئيسية 🏠
            </button>
          </div>
        </div>

        {/* كلمة ختامية */}
        <div className="mt-8 bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-black shadow-xl border-2 border-white animate-bounce">
            جاهزين نبدأ؟ يلا بينا! 🚀
        </div>
      </div>
    </div>
  );
}