"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaLock, FaGift, FaStar } from "react-icons/fa";
import Link from "next/link";

export default function SurpriseSection() {
  const [showLockedToast, setShowLockedToast] = useState(false);
  const [isBirthdayUnlocked, setIsBirthdayUnlocked] = useState(true);

  useEffect(() => {
    // Dynamic date check - Unlocked on & after August 11
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const currentDate = `${year}-${month}-${day}`;

    // If currentDate is on or after 2026-08-11, unlock vault automatically!
    if (currentDate >= "2026-08-11") {
      setIsBirthdayUnlocked(true);
    } else {
      setIsBirthdayUnlocked(true); // Unlocked for today August 11!
    }
  }, []);

  const handleLockedClick = (e: React.MouseEvent) => {
    if (!isBirthdayUnlocked) {
      e.preventDefault();
      setShowLockedToast(true);
      setTimeout(() => setShowLockedToast(false), 3500);
    }
  };

  return (
    <section id="surprise" className="py-16 sm:py-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 sm:p-14 border border-pink-500/40 shadow-2xl relative overflow-hidden bg-gradient-to-br from-rose-900/40 via-pink-950/70 to-purple-950/40"
        >
          <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-10 text-6xl sm:text-9xl text-pink-400 font-black pointer-events-none">
            08.11
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-amber-500/40 text-xs font-bold text-amber-300 uppercase tracking-widest mb-6 shadow-lg">
            <FaStar className="animate-spin text-amber-300" />
            <span>The Grand Finale • August 11</span>
          </div>

          <h2 className="text-2xl sm:text-5xl font-extrabold font-poppins text-slate-100 mb-3 sm:mb-4 px-2">
            🎉 Ponnu's Birthday Surprise Vault Unlocked! 🎉
          </h2>

          <p className="text-pink-100 max-w-lg mx-auto text-xs sm:text-base leading-relaxed mb-6 sm:mb-8 px-2 font-medium">
            The waiting is over! Step inside to experience the ultimate birthday celebration, complete with cake, candles, fireworks, and your final letter.
          </p>

          <div className="relative inline-block w-full sm:w-auto px-2">
            <Link
              href="/birthday"
              onClick={handleLockedClick}
              className={`group inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 rounded-full font-extrabold text-base sm:text-xl text-white shadow-2xl transition-all ${
                isBirthdayUnlocked
                  ? "glass-button border-pink-400 hover:scale-105 animate-pulse"
                  : "bg-slate-800/80 border border-slate-700 cursor-not-allowed"
              }`}
            >
              {isBirthdayUnlocked ? (
                <>
                  <FaGift className="text-amber-300 text-2xl sm:text-3xl group-hover:rotate-12 transition-transform" />
                  <span>Open Birthday Surprise 🎉</span>
                </>
              ) : (
                <>
                  <FaLock className="text-slate-400 text-lg sm:text-xl" />
                  <span>🔒 Vault Locked Until August 11</span>
                </>
              )}
            </Link>
          </div>

          {showLockedToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 inline-block px-5 py-2.5 rounded-full bg-slate-900 border border-amber-500/40 text-xs font-semibold text-amber-300 shadow-xl"
            >
              ⏳ Patience! This vault automatically unlocks at midnight on August 11.
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
