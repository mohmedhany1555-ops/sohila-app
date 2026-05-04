"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

export default function Point2Page() {
  const router = useRouter();

  // حالة النشاط التفاعلي
  const [quiz, setQuiz] = useState({ q1: null, q2: null });
  const [showFeedback, setShowFeedback] = useState({ q1: false, q2: false });

  const handleAnswer = (question, isCorrect) => {
    setQuiz({ ...quiz, [question]: isCorrect });
    setShowFeedback({ ...showFeedback, [question]: true });
  };

  return (
    <div className="relative z-10 min-h-screen p-8 flex flex-col items-center" dir="rtl">
      
      {/* صف الأزرار العلوية */}
      <div className="w-full max-w-6xl flex justify-between mb-8">
        <button 
          onClick={() => router.push('/subject2')} 
          className="bg-white/80 px-6 py-2 rounded-full font-bold shadow-sm border border-green-100 hover:bg-white transition-all"
        >
          السابق
        </button>
        
      </div>

      <h1 className="text-4xl font-bold text-green-900 mb-10 bg-white/60 px-10 py-4 rounded-3xl border border-green-200 shadow-sm text-center">
        كيف يعمل الجهاز الهضمي؟ (2)
      </h1>

      <div className="max-w-5xl w-full bg-white/95 p-12 rounded-[2.5rem] shadow-2xl border border-green-50 space-y-10">
        
        {/* الأمعاء الدقيقة */}
        <section className="bg-indigo-50 p-8 rounded-3xl border-r-8 border-indigo-600 shadow-sm">
          <h2 className="text-3xl font-black text-indigo-900 mb-6 underline decoration-indigo-200 underline-offset-8">الأمعاء الدقيقة</h2>
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">
            عبارة عن أنبوب طويل ملتف يزيد طوله عن <span className="font-bold text-indigo-700">ستة أمتار</span> تقريباً، وتتم فيها العمليات الآتية:
          </p>
          <div className="grid gap-4">
            <div className="bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm">
              <h3 className="text-xl font-bold text-indigo-800 mb-2">● إكمال عملية الهضم:</h3>
              <p className="text-gray-700">يتم هضم عصارات الكبد والبنكرياس في الأمعاء الدقيقة لإتمام هضم الطعام وتحويله إلى عناصر غذائية.</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-indigo-100 shadow-sm">
              <h3 className="text-xl font-bold text-indigo-800 mb-2">● امتصاص العناصر الغذائية:</h3>
              <p className="text-gray-700">تنتقل العناصر عبر جدران الأمعاء الدقيقة من خلال شعيرات دموية دقيقة تحملها وتوزعها على جميع أجزاء الجسم.</p>
            </div>
          </div>
        </section>

        {/* الأمعاء الغليظة */}
        <section className="bg-slate-50 p-8 rounded-3xl border-r-8 border-slate-600 shadow-sm">
          <h2 className="text-3xl font-black text-slate-900 mb-4 underline decoration-slate-200 underline-offset-8">الأمعاء الغليظة</h2>
          <p className="text-xl text-gray-800 leading-relaxed">
            تمتص الأمعاء الغليظة <span className="font-bold">السوائل</span> من الطعام غير المهضوم فيصبح فضلات صلبة تخرج عن طريق <span className="font-bold text-red-600">فتحة الشرج</span>.
          </p>
        </section>

        {/* قسم الفيديو التعليمي */}
        <div className="bg-black p-4 rounded-[2rem] shadow-2xl overflow-hidden border-8 border-white">
          <h3 className="text-white text-center mb-4 font-bold">📺 شاهد رحلة الهضم بالتفصيل:</h3>
          <div className="aspect-video">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/2bAhlRSXYHU" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <hr className="border-green-100" />

        {/* النشاط التفاعلي */}
        <div className="space-y-8">
          <h2 className="text-3xl font-black text-center text-orange-600">🌟 نشاط مراحل الهضم:</h2>

          <div className="bg-orange-50 p-8 rounded-3xl border-2 border-orange-200 shadow-sm">
            <p className="text-2xl font-bold text-orange-900 mb-6">1. كم يبلغ طول الأمعاء الدقيقة تقريباً؟</p>
            <div className="flex gap-4">
              <button 
                onClick={() => handleAnswer('q1', true)} 
                className={`flex-1 py-5 rounded-2xl text-xl font-bold transition-all border-2 ${showFeedback.q1 && quiz.q1 ? 'bg-green-600 text-white border-green-700' : 'bg-white text-orange-800 border-orange-100 hover:border-orange-400'}`}
              >6 أمتار تقريباً</button>
              <button 
                onClick={() => handleAnswer('q1', false)} 
                className={`flex-1 py-5 rounded-2xl text-xl font-bold transition-all border-2 ${showFeedback.q1 && !quiz.q1 ? 'bg-red-500 text-white border-red-600' : 'bg-white text-orange-800 border-orange-100 hover:border-orange-400'}`}
              >متر واحد فقط</button>
            </div>
          </div>

          <div className="bg-orange-50 p-8 rounded-3xl border-2 border-orange-200 shadow-sm">
            <p className="text-2xl font-bold text-orange-900 mb-6">2. ما هي وظيفة الأمعاء الغليظة؟</p>
            <div className="flex gap-4">
              <button 
                onClick={() => handleAnswer('q2', false)} 
                className={`flex-1 py-5 rounded-2xl text-xl font-bold transition-all border-2 ${showFeedback.q2 && !quiz.q2 ? 'bg-red-500 text-white border-red-600' : 'bg-white text-orange-800 border-orange-100 hover:border-orange-400'}`}
              >هضم الطعام بالأسنان</button>
              <button 
                onClick={() => handleAnswer('q2', true)} 
                className={`flex-1 py-5 rounded-2xl text-xl font-bold transition-all border-2 ${showFeedback.q2 && quiz.q2 ? 'bg-green-600 text-white border-green-700' : 'bg-white text-orange-800 border-orange-100 hover:border-orange-400'}`}
              >امتصاص السوائل من الفضلات</button>
            </div>
          </div>
        </div>

        {/* زر العودة */}
        <button 
          onClick={() => router.push('/subjects')} 
          disabled={!showFeedback.q1 || !showFeedback.q2}
          className={`w-full py-6 rounded-2xl text-2xl font-black shadow-2xl transition-all ${showFeedback.q1 && showFeedback.q2 ? 'bg-blue-700 text-white scale-102 hover:bg-blue-800' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
        >
          {showFeedback.q1 && showFeedback.q2 ? "تم إنهاء الرحلة! عُد للخريطة لفتح الاختبار النهائي 🏆" : "جاوب على الأسئلة لتكمل المهمة 🔓"}
        </button>

      </div>
    </div>
  );
}