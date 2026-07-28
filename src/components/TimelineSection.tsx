"use client";

import { motion } from "framer-motion";
import { TIMELINE_ITEMS } from "@/data/birthdayData";
import { FaHistory, FaBookmark } from "react-icons/fa";

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest mb-4">
            <FaHistory />
            <span>Our Journey</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-poppins text-slate-100">
            Milestones of Friendship
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-3">
            A look back at some of the key chapters that brought us to where we are today.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-32 space-y-12 pl-6 sm:pl-10">
          {TIMELINE_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-500 flex items-center justify-center group-hover:scale-125 group-hover:border-cyan-400 transition-all duration-300 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-purple-400 group-hover:bg-cyan-300" />
              </div>

              {/* Year/Chapter Left Label (Visible on desktop) */}
              <div className="hidden sm:block absolute -left-36 top-1 text-right w-24 text-xs font-bold uppercase tracking-widest text-purple-400">
                {item.year}
              </div>

              {/* Card content */}
              <div className="glass-card rounded-3xl p-6 border border-purple-500/20 shadow-xl hover:border-purple-400/40 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="sm:hidden text-xs font-bold text-purple-400 uppercase tracking-widest">
                    {item.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 border border-purple-500/20 text-purple-300">
                    <FaBookmark className="text-xs" />
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-poppins text-slate-100">
                  {item.title}
                </h3>
                <h4 className="text-xs font-medium text-cyan-400 mb-3">
                  {item.subtitle}
                </h4>
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
