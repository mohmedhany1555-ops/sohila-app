"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

export default function ExamPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [wrongQuestions, setWrongQuestions] = useState([]); // لحفظ الأسئلة اللي جاوبها غلط
  const [isReviewing, setIsReviewing] = useState(false); // هل هو في مرحلة المراجعة؟
  const [revealedAnswer, setRevealedAnswer] = useState(null); // لإظهار الإجابة الصحيحة لو فشل

  const allQuestions = [
    { question: "أين تبدأ عملية الهضم؟", options: ["المعدة", "الفم", "الأمعاء الدقيقة", "المريء"], answer: "الفم" },
    { question: "ما هو العضو المسؤول عن امتصاص العناصر الغذائية؟", options: ["الكبد", "البلعوم", "الأمعاء الدقيقة", "الأسنان"], answer: "الأمعاء الدقيقة" },
    { question: "العضو الذي يخلط الطعام بالحمض هو:", options: ["المعدة", "المرارة", "اللسان", "الشرج"], answer: "المعدة" },
    { question: "وظيفة الأسنان هي تقطيع الطعام وتفتيته.", options: ["صح", "خطأ"], answer: "صح" },
    { question: "يتم طرد الفضلات خارج الجسم عن طريق:", options: ["الأنف", "القلب", "فتحة الشرج", "العين"], answer: "فتحة الشرج" }
  ];

  const handleAnswer = (selected) => {
    const currentQ = isReviewing ? wrongQuestions[currentQuestion] : allQuestions[currentQuestion];

    if (selected === currentQ.answer) {
      if (!isReviewing) setScore(score + 2);
      setRevealedAnswer(null);
      moveToNext();
    } else {
      if (!isReviewing) {
        setWrongQuestions([...wrongQuestions, currentQ]);
        moveToNext();
      } else {
        // لو جاوب غلط في المراجعة، نظهر له الإجابة الصح
        setRevealedAnswer(currentQ.answer);
      }
    }
  };

  const moveToNext = () => {
    const list = isReviewing ? wrongQuestions : allQuestions;
    if (currentQuestion + 1 < list.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      if (!isReviewing && wrongQuestions.length > 0) {
        // البدء في مراجعة الأخطاء
        setIsReviewing(true);
        setCurrentQuestion(0);
      } else {
        setShowResult(true);
      }
    }
  };

  const getGradeInfo = () => {
    if (score === 10) return { label: "امتياز 🏆", color: "text-yellow-400", msg: "أنت بطل خارق في العلوم!" };
    if (score >= 8) return { label: "جيد جداً ⭐", color: "text-green-300", msg: "أداء رائع ومتميز!" };
    if (score >= 7) return { label: "جيد 👍", color: "text-blue-200", msg: "أحسنت، استمر في التقدم!" };
    if (score >= 5) return { label: "مقبول 📑", color: "text-orange-200", msg: "جيد، ولكن يمكنك التحسن أكثر." };
    return { label: "ضعيف 🔍", color: "text-red-400", msg: "تحتاج لمراجعة المحتوى مرة أخرى." };
  };

  if (showResult) {
    const grade = getGradeInfo();
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="bg-white/20 backdrop-blur-xl p-10 rounded-[3rem] border border-white/30 shadow-2xl max-w-lg w-full">
          <h2 className="text-3xl font-bold mb-4">النتيجة النهائية</h2>
          <p className="text-6xl font-black mb-2">{score} / 10</p>
          <p className={`text-4xl font-black mb-6 ${grade.color}`}>{grade.label}</p>
          <p className="text-xl mb-8">{grade.msg}</p>
          <button 
            onClick={() => router.push('/subjects')}
            className="w-full bg-cyan-600 p-4 rounded-2xl font-bold hover:bg-cyan-700 transition-all shadow-lg"
          >
            العودة لصفحة الموضوعات 📚
          </button>
        </div>
      </div>
    );
  }

  const activeQ = isReviewing ? wrongQuestions[currentQuestion] : allQuestions[currentQuestion];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-white">
      {isReviewing && (
        <div className="bg-yellow-500 text-black px-6 py-2 rounded-full font-black mb-6 animate-bounce">
          مرحلة مراجعة الأخطاء 🧠
        </div>
      )}

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20 shadow-xl">
        <h2 className="text-3xl font-black mb-10 text-center leading-relaxed italic">
          {activeQ.question}
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {activeQ.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="bg-white/20 p-5 rounded-2xl text-xl font-bold hover:bg-white/40 transition-all text-right border border-white/10"
            >
              {opt}
            </button>
          ))}
        </div>

        {revealedAnswer && (
          <div className="mt-8 p-6 bg-red-500/40 border-2 border-red-500 rounded-2xl text-center">
            <p className="text-xl font-bold">للاسف الإجابة خطأ ❌</p>
            <p className="text-2xl font-black">الإجابة الصحيحة هي: {revealedAnswer}</p>
            <button 
              onClick={moveToNext}
              className="mt-4 bg-white text-red-600 px-6 py-2 rounded-full font-black hover:bg-gray-100"
            >
              فهمت، السؤال التالي
            </button>
          </div>
        )}
      </div>
    </div>
  );
}