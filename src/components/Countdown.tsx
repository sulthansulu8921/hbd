"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaClock, FaGift } from "react-icons/fa";
import Link from "next/link";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthday: boolean;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isBirthday: false,
  });

  useEffect(() => {
    // Target date: August 11, 2026 00:00:00
    const targetDate = new Date("2026-08-11T00:00:00").getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isBirthday: true,
        });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds, isBirthday: false });
      }
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown" className="py-16 sm:py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest mb-4">
          <FaClock />
          <span>Live Countdown</span>
        </div>

        <h2 className="text-2xl sm:text-5xl font-bold font-poppins text-slate-100 mb-3 sm:mb-4 px-2">
          Counting Down to Ponnu's Birthday
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-base mb-8 sm:mb-12 px-4">
          Every second brings us closer to celebrating Hiba Fathima (Ponnu)'s special day on August 11.
        </p>

        {timeLeft.isBirthday ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card rounded-3xl p-6 sm:p-12 border border-purple-500/50 shadow-2xl bg-gradient-to-r from-purple-900/40 via-cyan-900/40 to-amber-900/40 max-w-2xl mx-auto"
          >
            <span className="text-4xl sm:text-7xl">🎉</span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 sm:mt-4 font-poppins">
              IT'S PONNU'S BIRTHDAY!
            </h3>
            <p className="text-purple-200 mt-2 text-xs sm:text-base">
              The grand celebration is waiting for you.
            </p>
            <Link
              href="/birthday"
              className="inline-flex items-center justify-center gap-3 mt-6 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base text-white glass-button shadow-xl w-full sm:w-auto"
            >
              <FaGift className="text-amber-300 text-lg sm:text-xl" />
              <span>Enter Ponnu's Birthday Celebration</span>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 max-w-3xl mx-auto px-2">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-3xl p-4 sm:p-6 border border-purple-500/20 shadow-xl flex flex-col items-center justify-center hover:border-purple-400/40 transition-all group"
              >
                <span className="text-3xl sm:text-6xl font-black font-poppins bg-clip-text text-transparent bg-gradient-to-b from-white to-purple-300 group-hover:scale-110 transition-transform">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
