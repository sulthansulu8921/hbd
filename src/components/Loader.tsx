"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaGift, FaMagic, FaStar } from "react-icons/fa";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenGift = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Sparkles & Confetti Explosion
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#7c3aed", "#06b6d4", "#f59e0b", "#10b981"],
    });

    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8 } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white px-4"
      >
        {/* Glowing backdrop */}
        <div className="absolute w-72 h-72 bg-purple-600/30 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-md">
          {/* Animated Gift Box Icon */}
          <motion.div
            animate={
              isOpen
                ? { scale: [1, 1.3, 0], rotate: [0, 15, -15, 0] }
                : { y: [0, -12, 0], rotate: [0, 2, -2, 0] }
            }
            transition={
              isOpen
                ? { duration: 1 }
                : { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }
            onClick={handleOpenGift}
            className="cursor-pointer group relative p-6 glass-card rounded-3xl border border-purple-500/40 shadow-2xl hover:border-purple-400"
          >
            <div className="absolute -top-3 -right-3 text-amber-400 animate-bounce">
              <FaStar className="text-xl" />
            </div>
            <FaGift className="text-7xl text-purple-400 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(124,58,237,0.8)]" />
          </motion.div>

          <h2 className="mt-8 text-2xl font-bold font-poppins bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-300 to-amber-300">
            A Birthday Journey
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {isOpen ? "Unlocking magic..." : "Click the gift box to begin your journey"}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenGift}
            className="mt-6 flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm glass-button text-white"
          >
            <FaMagic className="text-amber-300" />
            <span>Open Gift</span>
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
