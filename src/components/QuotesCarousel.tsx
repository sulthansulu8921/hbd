"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FRIENDSHIP_QUOTES } from "@/data/birthdayData";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaHeart } from "react-icons/fa";

export default function QuotesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % FRIENDSHIP_QUOTES.length);
  };

  const prevQuote = () => {
    setCurrentIndex((prev) => (prev - 1 + FRIENDSHIP_QUOTES.length) % FRIENDSHIP_QUOTES.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextQuote();
    }, 7000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section id="quotes" className="py-16 sm:py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-purple-500/30 text-xs font-semibold text-purple-300 uppercase tracking-widest mb-4">
            <FaQuoteLeft />
            <span>Words of Friendship</span>
          </div>

          <h2 className="text-2xl sm:text-5xl font-bold font-poppins text-slate-100 px-2">
            20 Quotes on True Friendship
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-base mt-2 sm:mt-3 px-4">
            Celebrating the unique, unbreakable bond of best friends.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative glass-card rounded-3xl p-6 sm:p-12 border border-purple-500/30 shadow-2xl overflow-hidden min-h-[260px] flex flex-col justify-between">
          <div className="absolute top-6 left-6 text-purple-500/20 text-4xl sm:text-6xl">
            <FaQuoteLeft />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 my-auto text-center px-2 sm:px-6"
            >
              <p className="text-base sm:text-2xl text-slate-100 font-light font-poppins italic leading-relaxed">
                "{FRIENDSHIP_QUOTES[currentIndex]}"
              </p>
              <div className="mt-4 sm:mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-purple-400">
                <FaHeart className="text-xs" />
                <span>Quote #{currentIndex + 1} of 20</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6 sm:mt-8 pt-4 border-t border-slate-800/80">
            <button
              onClick={prevQuote}
              className="p-2.5 sm:p-3 rounded-full glass-card hover:border-purple-400 text-slate-300 hover:text-white transition-colors"
              aria-label="Previous Quote"
            >
              <FaChevronLeft className="text-xs sm:text-sm" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-[180px] sm:max-w-[220px] px-2 py-1 scrollbar-none">
              {FRIENDSHIP_QUOTES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all shrink-0 ${
                    i === currentIndex
                      ? "w-6 bg-purple-500"
                      : "w-2 bg-slate-400/40 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to quote ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextQuote}
              className="p-3 rounded-full glass-card hover:border-purple-400 text-slate-300 hover:text-white transition-colors"
              aria-label="Next Quote"
            >
              <FaChevronRight className="text-xs sm:text-sm" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
