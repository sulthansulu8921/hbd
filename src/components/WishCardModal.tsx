"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaHeart, FaShareAlt } from "react-icons/fa";
import confetti from "canvas-confetti";

interface WishCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishCardModal({ isOpen, onClose }: WishCardModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Trigger festive birthday confetti explosion
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.5 },
        colors: ["#ec4899", "#f43f5e", "#d946ef", "#f59e0b"],
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto no-print">
        {/* Darkened Pink Backdrop Blur Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-rose-950/85 backdrop-blur-md"
        />

        {/* Modal Card Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto glass-card rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-pink-500/50 shadow-[0_0_50px_rgba(236,72,153,0.4)] bg-rose-950/95 my-auto max-h-[92vh] flex flex-col justify-between"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-3.5 sm:px-5 py-2.5 sm:py-3.5 border-b border-pink-500/30 bg-rose-950/90 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <FaHeart className="text-pink-400 animate-pulse text-xs sm:text-sm shrink-0" />
              <span className="text-xs sm:text-sm font-bold font-poppins text-pink-200 truncate">
                Special Birthday Wish Card
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-pink-900/60 hover:bg-pink-800 text-pink-200 hover:text-white transition-colors shrink-0 ml-2 border border-pink-500/30"
              aria-label="Close Wish Card"
            >
              <FaTimes className="text-xs sm:text-sm" />
            </button>
          </div>

          {/* Full Birthday Wish Card Image Display */}
          <div className="relative w-full overflow-y-auto bg-rose-950 flex items-center justify-center p-2 sm:p-4 my-auto">
            <img
              src="/images/ponnu-birthday-wish-card.jpg"
              alt="Happy Birthday Dear Sister - Hiba Fathima (Ponnu)"
              className="w-full h-auto rounded-xl sm:rounded-2xl object-contain shadow-2xl border border-pink-500/40 max-h-[58vh] sm:max-h-[66vh]"
            />
          </div>

          {/* Bottom Action Footer Bar */}
          <div className="p-3 sm:p-4 bg-rose-950/90 border-t border-pink-500/30 flex flex-col xs:flex-row items-center justify-between gap-2.5 shrink-0">
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied! Share the birthday wish card with Ponnu ❤️");
                }
              }}
              className="flex items-center justify-center gap-2 w-full xs:w-auto px-4 py-2 rounded-full glass-card border border-pink-500/40 text-xs font-semibold text-pink-200 hover:text-white transition-all"
            >
              <FaShareAlt className="text-xs text-pink-400 shrink-0" />
              <span>Share Card</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full xs:w-auto px-5 sm:px-6 py-2.5 rounded-full glass-button text-xs sm:text-sm font-bold text-white shadow-xl"
            >
              <FaHeart className="text-amber-300 shrink-0" />
              <span>Explore Journey</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
