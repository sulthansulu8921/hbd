"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { FINAL_LETTER_TEXT } from "@/data/birthdayData";
import { FaHeart, FaPrint, FaArrowLeft, FaStar } from "react-icons/fa";
import Link from "next/link";

export default function BirthdayPage() {
  const [candlesBlown, setCandlesBlown] = useState(false);

  useEffect(() => {
    // Launch Fireworks & Confetti on page load
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: NodeJS.Timeout = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const handleBlowCandles = () => {
    if (candlesBlown) return;
    setCandlesBlown(true);

    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#7c3aed", "#06b6d4", "#f59e0b", "#10b981", "#ec4899"],
    });
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-pink-950 to-purple-950 text-pink-50 py-12 sm:py-16 px-3 sm:px-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-pink-600/30 rounded-full blur-[100px] pointer-events-none" />

      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-6 sm:mb-8 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <FaArrowLeft />
          <span>Back to Journey</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full glass-card border border-amber-500/40 text-[10px] sm:text-xs font-bold text-amber-300 uppercase tracking-widest mb-6 shadow-xl max-w-[90vw] truncate"
        >
          <FaStar className="shrink-0" />
          <span className="truncate">August 11 • Ponnu's Celebration Day</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-6xl md:text-7xl font-extrabold font-poppins bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-200 to-amber-300 drop-shadow-lg px-2"
        >
          🎉 Happy Birthday Ponnu! 🎉
        </motion.h1>

        <p className="mt-3 sm:mt-4 text-slate-300 text-sm sm:text-lg max-w-xl mx-auto font-light px-2">
          Today is all about honoring Hiba Fathima (Ponnu)'s amazing journey, your infectious smile, and your beautiful soul.
        </p>

        {/* Interactive Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-8 sm:my-12 glass-card rounded-3xl p-6 sm:p-12 border border-purple-500/30 shadow-2xl max-w-md mx-auto relative no-print flex flex-col items-center"
        >
          <h3 className="text-base sm:text-xl font-bold font-poppins text-purple-200 mb-4 sm:mb-6">
            Make a Wish & Blow the Candles, Ponnu!
          </h3>

          {/* Cake Illustration */}
          <div
            onClick={handleBlowCandles}
            className="cursor-pointer group flex flex-col items-center justify-center p-4 sm:p-6 rounded-2xl hover:scale-105 transition-transform"
          >
            {/* Candles */}
            <div className="flex gap-3 sm:gap-4 mb-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex flex-col items-center">
                  {!candlesBlown ? (
                    <div className="w-2.5 sm:w-3 h-4 sm:h-5 bg-gradient-to-t from-amber-500 to-yellow-300 rounded-full animate-flame shadow-[0_0_12px_#f59e0b]" />
                  ) : (
                    <div className="w-1 h-3 bg-slate-500 rounded-full opacity-60 animate-pulse" />
                  )}
                  <div className="w-2 h-6 sm:h-8 bg-gradient-to-b from-purple-300 to-purple-500 rounded-t" />
                </div>
              ))}
            </div>

            {/* Cake Layers */}
            <div className="w-40 sm:w-48 h-8 sm:h-10 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 rounded-t-2xl border-b-4 border-amber-400/50 shadow-md" />
            <div className="w-48 sm:w-56 h-12 sm:h-14 bg-gradient-to-r from-slate-800 via-purple-900 to-slate-800 rounded-b-2xl border-t-2 border-white/20 shadow-xl flex items-center justify-center">
              <span className="text-[10px] sm:text-xs font-bold text-amber-300 tracking-widest uppercase">
                {candlesBlown ? "✨ Wish Made! ✨" : "Click to Blow Candles"}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Heartfelt Final Letter Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass-card rounded-3xl p-5 sm:p-14 border border-purple-500/40 shadow-2xl text-left relative overflow-hidden bg-slate-900/90 text-slate-200 font-light leading-relaxed my-8 sm:my-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 sm:pb-6 mb-6 border-b border-slate-800 gap-3">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-purple-400 flex items-center gap-2">
              <FaHeart className="text-amber-400 shrink-0" />
              <span>Final Birthday Letter for Ponnu</span>
            </span>
            <button
              onClick={handlePrintPDF}
              className="no-print self-start sm:self-auto flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full glass-card hover:border-cyan-400 text-xs font-semibold text-cyan-300 transition-colors"
            >
              <FaPrint />
              <span>Download PDF Letter</span>
            </button>
          </div>

          <div className="space-y-4 sm:space-y-6 text-sm sm:text-lg">
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-100">
              {FINAL_LETTER_TEXT.greeting}
            </h2>

            <p>{FINAL_LETTER_TEXT.p1}</p>
            <p>{FINAL_LETTER_TEXT.p2}</p>
            <p>{FINAL_LETTER_TEXT.p3}</p>
            <p>{FINAL_LETTER_TEXT.p4}</p>
            <p>{FINAL_LETTER_TEXT.p5}</p>

            <div className="pt-4 sm:pt-6 border-t border-slate-800 mt-6 sm:mt-8">
              <p className="font-semibold text-purple-300 italic text-base sm:text-lg">
                "{FINAL_LETTER_TEXT.closing}"
              </p>
              <p className="mt-3 sm:mt-4 whitespace-pre-line text-xs sm:text-sm text-slate-400 font-normal">
                {FINAL_LETTER_TEXT.signature}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
