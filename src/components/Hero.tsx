"use client";

import { motion } from "framer-motion";
import { FaChevronDown, FaStar, FaHeart } from "react-icons/fa";

interface HeroProps {
  onOpenWishCard?: () => void;
}

export default function Hero({ onOpenWishCard }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-20 sm:pt-28 pb-12 sm:pb-16 px-3 sm:px-6 overflow-hidden">
      {/* Floating Decorative Balloons */}
      <div className="absolute top-1/4 left-2 sm:left-12 animate-float pointer-events-none opacity-30 sm:opacity-60 hidden xs:block">
        <div className="w-8 h-12 sm:w-16 sm:h-20 bg-gradient-to-b from-purple-500 to-purple-700 rounded-full shadow-lg flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full translate-x-2 -translate-y-4" />
        </div>
        <div className="w-0.5 h-10 sm:h-16 bg-purple-400/40 mx-auto" />
      </div>

      <div className="absolute top-1/3 right-2 sm:right-16 animate-float-delayed pointer-events-none opacity-30 sm:opacity-60 hidden xs:block">
        <div className="w-8 h-12 sm:w-14 sm:h-18 bg-gradient-to-b from-cyan-400 to-blue-600 rounded-full shadow-lg flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white/40 rounded-full translate-x-2 -translate-y-4" />
        </div>
        <div className="w-0.5 h-10 sm:h-16 bg-cyan-400/40 mx-auto" />
      </div>

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center w-full px-1 sm:px-4">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4 sm:mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass-card border border-purple-500/30 text-[10px] sm:text-xs font-semibold text-purple-300 uppercase tracking-widest shadow-xl max-w-[92vw] truncate"
          >
            <FaStar className="text-amber-400 shrink-0" />
            <span className="truncate">A Special Gift for Ponnu (Hiba Fathima)</span>
          </motion.div>

          {onOpenWishCard && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={onOpenWishCard}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 border border-pink-400/50 text-[10px] sm:text-xs font-bold text-white shadow-lg hover:scale-105 transition-transform animate-pulse"
            >
              <FaHeart className="text-amber-300" />
              <span>💌 Open Special Wish Card</span>
            </motion.button>
          )}
        </div>

        {/* Infinite Moving Left-to-Right Square Photo Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-4 sm:my-8 w-full max-w-5xl overflow-hidden relative group cursor-pointer"
          onClick={() => {
            const galleryEl = document.getElementById("gallery");
            if (galleryEl) galleryEl.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {/* Edge Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-rose-950 to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-rose-950 to-transparent z-20 pointer-events-none" />

          {/* Left-to-Right Moving Track */}
          <div className="flex overflow-hidden py-2 sm:py-3">
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 18,
                  ease: "linear",
                },
              }}
              className="flex items-center gap-4 sm:gap-6 shrink-0"
            >
              {[
                {
                  id: "sq-1",
                  title: "Capture The Moment",
                  img: "/images/ponnu-red-dress.png",
                  border: "border-pink-500/50 shadow-pink-500/20",
                  tag: "❤️ Ponnu",
                },
                {
                  id: "sq-2",
                  title: "Charming & Graceful",
                  img: "/images/ponnu-black-hijab.png",
                  border: "border-rose-400/50 shadow-rose-500/20",
                  tag: "💖 Favorite Person",
                },
                {
                  id: "sq-3",
                  title: "Vineyard Joy",
                  img: "/images/ponnu-grape-vineyard.png",
                  border: "border-cyan-400/50 shadow-cyan-500/20",
                  tag: "✌️ Peace & Smiles",
                },
                {
                  id: "sq-4",
                  title: "Purple Elegance",
                  img: "/images/ponnu-purple-gown.png",
                  border: "border-amber-400/50 shadow-amber-500/20",
                  tag: "✨ Radiant",
                },
                {
                  id: "sq-5",
                  title: "Capture The Moment",
                  img: "/images/ponnu-red-dress.png",
                  border: "border-pink-500/50 shadow-pink-500/20",
                  tag: "❤️ Ponnu",
                },
                {
                  id: "sq-6",
                  title: "Charming & Graceful",
                  img: "/images/ponnu-black-hijab.png",
                  border: "border-rose-400/50 shadow-rose-500/20",
                  tag: "💖 Favorite Person",
                },
                {
                  id: "sq-7",
                  title: "Vineyard Joy",
                  img: "/images/ponnu-grape-vineyard.png",
                  border: "border-cyan-400/50 shadow-cyan-500/20",
                  tag: "✌️ Peace & Smiles",
                },
                {
                  id: "sq-8",
                  title: "Purple Elegance",
                  img: "/images/ponnu-purple-gown.png",
                  border: "border-amber-400/50 shadow-amber-500/20",
                  tag: "✨ Radiant",
                },
              ].map((card, idx) => (
                <div
                  key={`${card.id}-${idx}`}
                  className={`relative w-36 h-48 sm:w-52 sm:h-60 md:w-56 md:h-64 rounded-2xl sm:rounded-3xl overflow-hidden glass-card border-2 ${card.border} shadow-2xl shrink-0 group/card hover:scale-105 transition-transform duration-300`}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover object-center group-hover/card:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900/80 border border-white/20 text-[9px] sm:text-[10px] font-bold text-amber-300 mb-1">
                      {card.tag}
                    </span>
                    <h4 className="text-[11px] sm:text-sm font-bold font-poppins text-white truncate">
                      {card.title}
                    </h4>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-purple-500/30 text-[10px] sm:text-xs font-semibold text-purple-300 shadow-md">
            <FaHeart className="text-rose-400 text-xs animate-pulse" />
            <span>Moving Moments • Click to Explore Gallery</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-poppins tracking-tight leading-snug sm:leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-200 to-amber-300 drop-shadow-sm px-1"
        >
          Happy Birthday Journey, Ponnu!
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 sm:mt-6 text-sm sm:text-xl md:text-2xl text-slate-300 font-light max-w-2xl leading-relaxed px-2"
        >
          This website was crafted especially for <strong className="text-purple-300 font-medium">Hiba Fathima (Ponnu)</strong>—someone truly extraordinary. A celebration of friendship, laughter, and unforgettable memories.
        </motion.p>

        {/* Begin Journey CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 sm:mt-10 w-full sm:w-auto px-4"
        >
          <a
            href="#countdown"
            className="group flex sm:inline-flex items-center justify-center gap-3 w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-lg text-white glass-button shadow-2xl hover:shadow-purple-500/40"
          >
            <span>Begin Ponnu's Journey</span>
            <FaChevronDown className="group-hover:translate-y-1 transition-transform text-xs sm:text-base" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
