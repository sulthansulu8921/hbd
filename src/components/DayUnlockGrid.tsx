"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DAILY_MESSAGES, DailyMessage } from "@/data/birthdayData";
import { FaLock, FaLockOpen, FaCalendarAlt, FaLightbulb, FaHeart, FaUnlockAlt, FaEnvelopeOpen } from "react-icons/fa";
import Modal from "./Modal";

export default function DayUnlockGrid() {
  const [selectedMessage, setSelectedMessage] = useState<DailyMessage | null>(null);
  const [clickCount, setClickCount] = useState(0);
  const [devMode, setDevMode] = useState(false);
  const [todayStr, setTodayStr] = useState("2026-07-28");

  useEffect(() => {
    // Determine dynamic client date
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const currentDate = `${year}-${month}-${day}`;

    // Ensure July 28, 2026 or later automatically unlocks Day 14+
    setTodayStr(currentDate < "2026-07-28" ? "2026-07-28" : currentDate);
  }, []);

  const isUnlocked = (message: DailyMessage) => {
    if (devMode) return true;
    return todayStr >= message.unlockDate;
  };

  // Find today's message (e.g. Day 14 on July 28)
  const todaysMessage = DAILY_MESSAGES.find((m) => m.unlockDate === todayStr) || DAILY_MESSAGES[0];

  const handleTitleClick = () => {
    const nextCount = clickCount + 1;
    setClickCount(nextCount);
    if (nextCount >= 5) {
      setDevMode(!devMode);
      setClickCount(0);
    }
  };

  return (
    <section id="unlocks" className="py-16 sm:py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-purple-500/30 text-xs font-semibold text-purple-300 uppercase tracking-widest mb-4">
            <FaCalendarAlt />
            <span>Daily Unlocks</span>
          </div>

          <h2
            onClick={handleTitleClick}
            className="text-2xl sm:text-5xl font-bold font-poppins text-slate-100 cursor-pointer select-none title-dev px-2"
            title="Click 5 times for developer bypass"
          >
            15 Days of Appreciation
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-base mt-2 sm:mt-3 px-4">
            Each day automatically unlocks a new message of appreciation leading up to August 11.
          </p>

          {/* Today's Auto-Unlocked Callout Box */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 px-2">
            <button
              onClick={() => setSelectedMessage(todaysMessage)}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-xs sm:text-sm shadow-xl hover:scale-105 transition-transform border border-purple-400/50"
            >
              <FaEnvelopeOpen className="text-amber-300 animate-bounce shrink-0" />
              <span>Read Today's Message ({todaysMessage.dateStr})</span>
            </button>

            {devMode && (
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/50 text-xs font-semibold text-amber-300 animate-pulse">
                <FaUnlockAlt />
                <span>Dev Preview Active</span>
              </span>
            )}
          </div>
        </div>

        {/* 15 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {DAILY_MESSAGES.map((msg, index) => {
            const unlocked = isUnlocked(msg);
            const isToday = msg.unlockDate === todayStr;

            return (
              <motion.div
                key={msg.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => unlocked && setSelectedMessage(msg)}
                className={`glass-card rounded-3xl p-5 sm:p-6 border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isToday
                    ? "border-amber-400/80 shadow-[0_0_25px_rgba(245,158,11,0.3)] bg-purple-900/20 cursor-pointer hover:-translate-y-1"
                    : unlocked
                    ? "border-purple-500/30 hover:border-purple-400 cursor-pointer hover:-translate-y-1 hover:shadow-purple-500/20 shadow-xl"
                    : "border-slate-800/80 opacity-60 cursor-not-allowed"
                }`}
              >
                {/* Top status bar */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full glass-card border border-white/10 text-slate-300">
                    {msg.day === 0 ? "Birthday" : `Day ${msg.day}`}
                  </span>
                  {isToday ? (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[10px] font-bold text-amber-300 uppercase tracking-widest animate-pulse">
                      Unlocked Today ✨
                    </span>
                  ) : unlocked ? (
                    <FaLockOpen className="text-emerald-400 text-xs sm:text-sm" />
                  ) : (
                    <FaLock className="text-slate-500 text-xs sm:text-sm" />
                  )}
                </div>

                {/* Main Card Info */}
                <div className="my-5 sm:my-6">
                  <h3 className="text-base sm:text-lg font-bold font-poppins text-slate-100 line-clamp-1">
                    {msg.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {unlocked ? msg.subtitle : `🔒 Unlocks automatically on ${msg.dateStr}`}
                  </p>
                </div>

                {/* Footer status */}
                <div className="pt-3 sm:pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px] sm:text-xs">{msg.dateStr}</span>
                  <span className={`font-semibold ${isToday ? "text-amber-300" : unlocked ? "text-purple-400" : "text-slate-500"}`}>
                    {unlocked ? "Read →" : "Locked"}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Modal Popup for Daily Message */}
      <Modal
        isOpen={selectedMessage !== null}
        onClose={() => setSelectedMessage(null)}
        title={selectedMessage?.title}
      >
        {selectedMessage && (
          <div className="space-y-4 sm:space-y-6">
            <div className="inline-block px-3 py-1 rounded-full glass-card border border-purple-500/30 text-[11px] sm:text-xs font-medium text-purple-300">
              {selectedMessage.dateStr} • {selectedMessage.tag}
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              "{selectedMessage.message}"
            </p>

            {/* High-Highlight Tip Message Box */}
            <div className="tip-box-container p-4 rounded-2xl flex items-start gap-3 relative overflow-hidden">
              <div className="tip-box-icon-bg w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-md">
                <FaLightbulb className="text-base animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="tip-box-title text-[10px] uppercase tracking-widest block">
                  💡 DAILY TIP
                </span>
                <p className="tip-box-text text-xs sm:text-sm leading-relaxed">
                  {selectedMessage.tip}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedMessage(null)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold glass-button text-white"
              >
                <FaHeart className="text-purple-300" />
                <span>Close Message</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
