"use client";
import React from 'react';

export default function PageBackground({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0f172a] text-white">
      
      {/* الأيقونات الموزعة في الخلفية - شفافة جداً عشان متزغللش العين */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none overflow-hidden text-5xl">
        <span className="absolute top-[10%] left-[15%]">👄</span>
        <span className="absolute top-[25%] right-[12%]">🧪</span>
        <span className="absolute top-[45%] left-[8%]">🥣</span> {/* أيقونة للمعدة */}
        <span className="absolute top-[65%] right-[18%]">🧬</span>
        <span className="absolute bottom-[15%] left-[25%]">🌀</span> {/* أيقونة للأمعاء */}
        <span className="absolute bottom-[10%] right-[10%]">🔬</span>
      </div>

      {/* التدرج الكحلي الفاتح */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#1e1b4b] -z-10"></div>

      {/* المحتوى الفعلي */}
      <div className="relative z-10 w-full min-h-screen">
        {children}
      </div>
    </div>
  );
}