"use client";
import React from 'react';
import { useRouter } from "next/navigation";

export default function Subject1Page() {
  const router = useRouter();

  const organs = [
    "الفم", "البلعوم", "المريء", "المعدة", "الكبد", 
    "البنكرياس", "الأمعاء الدقيقة", "الأمعاء الغليظة", "المستقيم", "فتحة الشرج"
  ];

  return (
    <div className="relative z-10 min-h-screen p-8 flex flex-col items-center" dir="rtl">
      {/* صف الأزرار العلوية */}
      <div className="w-full max-w-6xl flex justify-between mb-8">
      </div>

      <h1 className="text-4xl font-bold text-blue-900 mb-10 bg-white/60 px-10 py-4 rounded-3xl border border-blue-200 shadow-sm">مكونات الجهاز الهضمي</h1>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 bg-white/95 p-10 rounded-[2.5rem] shadow-2xl border border-blue-50">
        {/* عمود الصورة */}
        <div className="rounded-3xl overflow-hidden border-4 border-blue-100 shadow-lg bg-white">
          <img src="https://i.ibb.co/Y7f6YvzH/image.jpg" alt="Digestive System" className="w-full h-auto object-contain" />
        </div>

        {/* عمود الأسماء */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-blue-800 border-b-2 border-blue-100 pb-2 inline-block">يتكون الجهاز الهضمي من:</h2>
          <div className="grid grid-cols-2 gap-4">
            {organs.map((org, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border-r-4 border-blue-600 shadow-sm font-bold text-blue-900 text-center hover:bg-blue-50 transition-colors">
                {org}
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-1 underline">🌟 نشاط:</h3>
            <p className="text-amber-900 font-medium text-lg">حاول تحديد موقع "المعدة" على الرسم التوضيحي المرفق.</p>
          </div>

          <button onClick={() => router.push('/subject1/point1')} className="w-full mt-4 bg-blue-700 text-white py-5 rounded-2xl text-2xl font-black hover:bg-blue-800 shadow-xl transition-transform hover:-translate-y-1">
            التالي: مسار الطعام ووظائف الأعضاء
          </button>
        </div>
      </div>
    </div>
  );
}