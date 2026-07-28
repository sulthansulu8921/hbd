"use client";

import { motion } from "framer-motion";
import { FRIENDSHIP_TRAITS } from "@/data/birthdayData";
import {
  FaRegSmileWink,
  FaHeart,
  FaSun,
  FaShieldAlt,
  FaRocket,
  FaHandHoldingHeart,
  FaLaughBeam,
  FaStar,
} from "react-icons/fa";

const ICON_MAP: Record<string, React.ReactNode> = {
  FaRegSmileWink: <FaRegSmileWink />,
  FaHeart: <FaHeart />,
  FaSun: <FaSun />,
  FaShieldAlt: <FaShieldAlt />,
  FaRocket: <FaRocket />,
  FaHandHoldingHeart: <FaHandHoldingHeart />,
  FaLaughBeam: <FaLaughBeam />,
  FaStar: <FaStar />,
};

export default function FriendshipSection() {
  return (
    <section id="traits" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-amber-500/30 text-xs font-semibold text-amber-300 uppercase tracking-widest mb-4">
            <FaStar />
            <span>Appreciation</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-poppins text-slate-100">
            Things That Make Ponnu Amazing
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-3">
            Just a few of the countless qualities that make Hiba Fathima (Ponnu) such an unforgettable favorite person.
          </p>
        </div>

        {/* 8 Animated Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FRIENDSHIP_TRAITS.map((trait, index) => (
            <motion.div
              key={trait.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-card rounded-3xl p-6 border shadow-xl bg-gradient-to-br ${trait.color} flex flex-col justify-between transition-all duration-300`}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl glass-card border border-white/10 flex items-center justify-center text-2xl mb-6 shadow-inner">
                  {ICON_MAP[trait.icon] || <FaStar />}
                </div>

                <h3 className="text-xl font-bold font-poppins text-slate-100">
                  {trait.title}
                </h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  {trait.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>Trait #{index + 1}</span>
                <span className="font-semibold text-amber-300">100% Genuine</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
