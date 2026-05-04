"use client";
import React from 'react';

export default function ContactPage() {
  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center p-6 text-white">
      
      {/* كارت التعريف الشخصي */}
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-[3rem] shadow-2xl border border-white/30 w-full max-w-2xl text-center">
        
        {/* الصورة الشخصية */}
        <div className="relative w-40 h-40 mx-auto mb-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-cyan-400 rounded-full animate-spin-slow opacity-70"></div>
          <img 
            src="https://i.ibb.co/JWjW27F3/image.png" 
            alt="Suhaila"
            className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
          />
        </div>

        <h1 className="text-4xl font-black mb-2 drop-shadow-md">سهيلة هاني الديب</h1>
        <p className="text-cyan-100 font-bold mb-8 text-lg">مُطورة منصة سهيلة التعليمية 🚀</p>

        {/* وسائل التواصل */}
        <div className="space-y-4 text-right">
          
          {/* واتساب */}
          <a href="https://wa.me/201501066933" target="_blank" className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-all border border-white/10 group">
            <span className="text-3xl">📞</span>
            <div className="flex-1">
              <p className="text-sm text-cyan-200">رقم الهاتف / واتساب</p>
              <p className="text-xl font-bold">01501066933</p>
            </div>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">⬅️</span>
          </a>

          {/* فيسبوك */}
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
            <span className="text-3xl">👤</span>
            <div className="flex-1">
              <p className="text-sm text-cyan-200">فيسبوك</p>
              <p className="text-xl font-bold">S Hany Eldeep</p>
            </div>
          </div>

          {/* البريد الإلكتروني */}
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10 overflow-hidden">
            <span className="text-3xl">✉️</span>
            <div className="flex-1">
              <p className="text-sm text-cyan-200">البريد الإلكتروني</p>
              <p className="text-base md:text-lg font-bold break-all">sohailahanyabdulsamadeldeep@gmail.com</p>
            </div>
          </div>

        </div>

        <p className="mt-8 text-sm text-white/60 italic">
          يسعدني دائماً تواصلكم لتطوير المنصة للأفضل ✨
        </p>

      </div>
    </div>
  );
}