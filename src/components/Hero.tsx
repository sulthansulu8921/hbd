"use client";

import { motion } from "framer-motion";
import { FaChevronDown, FaStar } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Floating Decorative Balloons (Hidden or scaled down on small mobile) */}
      <div className="absolute top-1/4 left-4 sm:left-20 animate-float pointer-events-none opacity-40 sm:opacity-60">
        <div className="w-10 h-14 sm:w-16 sm:h-20 bg-gradient-to-b from-purple-500 to-purple-700 rounded-full shadow-lg flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full translate-x-2 -translate-y-4" />
        </div>
        <div className="w-0.5 h-12 sm:h-16 bg-purple-400/40 mx-auto" />
      </div>

      <div className="absolute top-1/3 right-4 sm:right-24 animate-float-delayed pointer-events-none opacity-40 sm:opacity-60">
        <div className="w-9 h-12 sm:w-14 sm:h-18 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full shadow-lg flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full translate-x-2 -translate-y-4" />
        </div>
        <div className="w-0.5 h-12 sm:h-16 bg-cyan-400/40 mx-auto" />
      </div>

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center w-full px-2 sm:px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full glass-card border border-purple-500/30 text-[11px] sm:text-xs font-semibold text-purple-300 uppercase tracking-widest mb-6 shadow-xl max-w-[90vw] truncate"
        >
          <FaStar className="text-amber-400 shrink-0" />
          <span className="truncate">A Special Gift for Ponnu (Hiba Fathima)</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl sm:text-6xl md:text-7xl font-extrabold font-poppins tracking-tight leading-tight sm:leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-200 to-amber-300 drop-shadow-sm px-2"
        >
          Happy Birthday Journey, Ponnu!
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-base sm:text-2xl text-slate-300 font-light max-w-2xl leading-relaxed px-2"
        >
          This website was crafted especially for <strong className="text-purple-300 font-medium">Hiba Fathima (Ponnu)</strong>—someone truly extraordinary. A celebration of friendship, laughter, and unforgettable memories.
        </motion.p>

        {/* Begin Journey CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 sm:mt-10 w-full sm:w-auto px-4"
        >
          <a
            href="#countdown"
            className="group flex sm:inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-base sm:text-lg text-white glass-button shadow-2xl hover:shadow-purple-500/40"
          >
            <span>Begin Ponnu's Journey</span>
            <FaChevronDown className="group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
