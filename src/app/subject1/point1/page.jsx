"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

export default function Point1Page() {
  const router = useRouter();

  // حالة الأسئلة التفاعلية
  const [answers, setAnswers] = useState({ q1: null, q2: null });
  const [showFeedback, setShowFeedback] = useState({ q1: false, q2: false });

  const path = [
    { m: "الفم", d: "مضغ الطعام وترطيبه باللعـــاب." },
    { m: "المريء", d: "نقل الطعام إلى المعـــــدة." },
    { m: "المعدة", d: "خلط الطعام بالعصارات الهاضمة." },
    { m: "الأمعاء الدقيقة", d: "استكمال الهضم وامتصاص الغذاء." },
    { m: "الأمعاء الغليظة", d: "امتصاص الماء وتكوين الفضلات." },
    { m: "فتحة الشرج", d: "إخراج الفضـــــــــلات." }
  ];

  const handleAnswer = (question, isCorrect) => {
    setAnswers({ ...answers, [question]: isCorrect });
    setShowFeedback({ ...showFeedback, [question]: true });
  };

  return (
    <div className="relative z-10 min-h-screen p-8 flex flex-col items-center" dir="rtl">
      {/* صف الأزرار العلوية */}
      <div className="w-full max-w-6xl flex justify-between mb-8">
        <button onClick={() => router.push('/subject1')} className="bg-white/80 px-6 py-2 rounded-full font-bold shadow-sm border border-green-100 hover:bg-white transition-all">السابق</button>
      </div>

      <h1 className="text-4xl font-bold text-green-900 mb-10 bg-white/60 px-10 py-4 rounded-3xl border border-green-200 shadow-sm text-center">
        مسار الطعام في الجهاز الهضمي
      </h1>

      <div className="max-w-4xl w-full bg-white/95 p-12 rounded-[2.5rem] shadow-2xl border border-green-50">
        
        {/* عرض المحتوى الأصلي */}
        <div className="space-y-4 mb-12">
          {path.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center gap-4 bg-white p-6 rounded-2xl border-r-8 border-green-600 shadow-md hover:bg-green-50 transition-all">
              <span className="text-2xl font-black text-green-800 min-w-[150px]">{step.m}:</span>
              <span className="text-xl text-gray-800 font-medium">{step.d}</span>
            </div>
          ))}
        </div>

        <hr className="border-green-100 mb-10" />

        {/* قسم النشاط التفاعلي الجديد */}
        <div className="space-y-10">
          <h2 className="text-3xl font-black text-center text-blue-900 mb-8">🌟 اختبر معلوماتك الآن!</h2>

          {/* السؤال الأول */}
          <div className="bg-blue-50 p-8 rounded-3xl border-2 border-blue-100 shadow-sm">
            <p className="text-2xl font-bold text-blue-900 mb-6">1. ما هو العضو المسؤول عن امتصاص الغذاء المفيد ونقله للدم؟</p>
            <div className="flex gap-4">
              <button 
                onClick={() => handleAnswer('q1', true)}
                className={`flex-1 py-4 rounded-2xl text-xl font-bold transition-all ${showFeedback.q1 && answers.q1 ? 'bg-green-600 text-white' : 'bg-white border-2 border-blue-200 hover:border-blue-500 text-blue-800'}`}
              >الأمعاء الدقيقة</button>
              <button 
                onClick={() => handleAnswer('q1', false)}
                className={`flex-1 py-4 rounded-2xl text-xl font-bold transition-all ${showFeedback.q1 && !answers.q1 ? 'bg-red-500 text-white' : 'bg-white border-2 border-blue-200 hover:border-blue-500 text-blue-800'}`}
              >الأمعاء الغليظة</button>
            </div>
            {showFeedback.q1 && (
              <p className={`mt-4 text-center font-bold text-lg ${answers.q1 ? 'text-green-600' : 'text-red-600'}`}>
                {answers.q1 ? "✅ إجابة رائعة! فعلاً الأمعاء الدقيقة هي المسؤولة." : "❌ حاول مرة أخرى! الأمعاء الغليظة تمتص الماء فقط."}
              </p>
            )}
          </div>

          {/* السؤال الثاني */}
          <div className="bg-blue-50 p-8 rounded-3xl border-2 border-blue-100 shadow-sm">
            <p className="text-2xl font-bold text-blue-900 mb-6">2. ما هي وظيفة المريء الأساسية في رحلة الطعام؟</p>
            <div className="flex gap-4">
              <button 
                onClick={() => handleAnswer('q2', false)}
                className={`flex-1 py-4 rounded-2xl text-xl font-bold transition-all ${showFeedback.q2 && !answers.q2 ? 'bg-red-500 text-white' : 'bg-white border-2 border-blue-200 hover:border-blue-500 text-blue-800'}`}
              >هضم الطعام كيميائياً</button>
              <button 
                onClick={() => handleAnswer('q2', true)}
                className={`flex-1 py-4 rounded-2xl text-xl font-bold transition-all ${showFeedback.q2 && answers.q2 ? 'bg-green-600 text-white' : 'bg-white border-2 border-blue-200 hover:border-blue-500 text-blue-800'}`}
              >نقل الطعام للمعدة</button>
            </div>
            {showFeedback.q2 && (
              <p className={`mt-4 text-center font-bold text-lg ${answers.q2 ? 'text-green-600' : 'text-red-600'}`}>
                {answers.q2 ? "✅ بطل! المريء هو الممر الواصل للمعدة." : "❌ إجابة خاطئة! المعدة هي التي تهضم كيميائياً."}
              </p>
            )}
          </div>
        </div>

        {/* زر الانتقال النهائي */}
        <button 
          onClick={() => router.push('/subject2')} 
          className={`w-full mt-12 py-6 rounded-2xl text-3xl font-black shadow-2xl transition-all ${showFeedback.q1 && showFeedback.q2 ? 'bg-green-700 text-white scale-105' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
          disabled={!showFeedback.q1 || !showFeedback.q2}
        >
          {showFeedback.q1 && showFeedback.q2 ? "ممتاز! انتقل لمراحل الهضم 🚀" : "جاوب على الأسئلة لتكمل الرحلة 🔓"}
        </button>
      </div>
    </div>
  );
}