"use client";
import React from 'react';
import { useRouter } from "next/navigation";

export default function Subject2Page() {
  const router = useRouter();

  return (
    <div className="relative z-10 min-h-screen p-8 flex flex-col items-center" dir="rtl">
      {/* الأزرار العلوية */}
      <div className="w-full max-w-6xl flex justify-between mb-8">
        <button onClick={() => router.push('/subject1/point1')} className="bg-white/80 px-6 py-2 rounded-full font-bold shadow-sm border border-green-100">السابق</button>
  
      </div>

      <h1 className="text-4xl font-bold text-green-900 mb-10 bg-white/60 px-10 py-4 rounded-3xl border border-green-200 shadow-sm text-center">
        كيف يعمل الجهاز الهضمي؟ (1)
      </h1>

      <div className="max-w-5xl w-full bg-white/95 p-12 rounded-[2.5rem] shadow-2xl border border-green-50 space-y-10">
        
        {/* قسم الفم */}
        <section className="bg-blue-50 p-8 rounded-3xl border-r-8 border-blue-500">
          <h2 className="text-3xl font-black text-blue-900 mb-4">أولاً: الفم</h2>
          <p className="text-xl text-gray-700 mb-4">تبدأ عملية الهضم في الفم الذي يحتوي على:</p>
          <ul className="space-y-4 text-xl">
            <li><span className="font-bold text-blue-700">1- الأسنان:</span> تقوم بمضغ الطعام وتحويله إلى قطع صغيرة.</li>
            <li><span className="font-bold text-blue-700">2- اللعاب:</span> سائل يقوم بترطيب الطعام وتفتيته ليسهل بلعه.</li>
            <li><span className="font-bold text-blue-700">3- اللسان:</span> يمزج الطعام باللعاب ليصبح طرياً ولينًا.</li>
          </ul>
        </section>

        {/* قسم المريء */}
        <section className="bg-green-50 p-8 rounded-3xl border-r-8 border-green-500">
          <h2 className="text-3xl font-black text-green-900 mb-4">ثانياً: المريء</h2>
          <p className="text-xl text-gray-800 leading-relaxed">
            عند البلع، يقوم البلعوم بدفع الطعام داخل المريء، وهو أنبوب به عضلات تتحرك لدفع الطعام إلى المعدة.
          </p>
        </section>

        {/* قسم المعدة */}
        <section className="bg-orange-50 p-8 rounded-3xl border-r-8 border-orange-500">
          <h2 className="text-3xl font-black text-orange-900 mb-4">ثالثاً: المعدة</h2>
          <p className="text-xl text-gray-800 space-y-2">
            يختلط الطعام مع حمض المعدة والعصارات الهضمية (الإنزيمات)، ويظل فيها عدة ساعات حتى يُهضم جزئياً، ثم تدفعه العضلات للأمعاء الدقيقة.
          </p>
        </section>

        <button onClick={() => router.push('/subject2/point2')} className="w-full bg-green-700 text-white py-5 rounded-2xl text-2xl font-black shadow-xl hover:bg-green-800 transition-all">
          نكمل الرحلة: الأمعاء والإخراج 👈
        </button>
      </div>
    </div>
  );
}