"use client";
import React from 'react';
import { useRouter } from "next/navigation";

export default function SubjectsPage() {
  const router = useRouter();

  const mainSubjects = [
    { id: 1, title: "تركيب الجهاز الهضمي", path: "/subject1", icon: "🦷" },
    { id: 2, title: "كيف يعمل الجهاز الهضمي؟", path: "/subject2", icon: "🍏" },
  ];

  return (
    <div className="min-h-screen p-8 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-black text-white mb-16 drop-shadow-lg text-center">
        خريطة رحلة الهضم 🗺️
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
        {mainSubjects.map((subject) => (
          <div 
            key={subject.id}
            onClick={() => router.push(subject.path)}
            className="group cursor-pointer bg-white/20 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl border-2 border-white/30 hover:bg-white/30 transition-all transform hover:-translate-y-2"
          >
            <div className="text-6xl mb-6 text-center">{subject.icon}</div>
            <h2 className="text-3xl font-black text-white text-center">{subject.title}</h2>
          </div>
        ))}

        <div 
          onClick={() => router.push('/exam')}
          className="cursor-pointer md:col-span-2 bg-gradient-to-r from-yellow-400 to-orange-500 p-10 rounded-[3rem] shadow-2xl border-b-8 border-orange-700 hover:brightness-110 transition-all text-white text-center"
        >
          <h2 className="text-4xl font-black">🏆 الاختبار النهائي الشامل</h2>
        </div>
      </div>

      {/* ❌ تم حذف زر "العودة للرئيسية" من هنا لأنه موجود فوق في الهيدر خلاص */}
    </div>
  );
}