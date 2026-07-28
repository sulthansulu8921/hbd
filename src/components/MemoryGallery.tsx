"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaImages, FaCamera, FaPaperPlane, FaHeart } from "react-icons/fa";

export default function MemoryGallery() {
  const [photoSentToast, setPhotoSentToast] = useState(false);

  const handleSendPhotoNotice = () => {
    setPhotoSentToast(true);
    setTimeout(() => setPhotoSentToast(false), 4000);
  };

  return (
    <section id="gallery" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest mb-4">
            <FaImages />
            <span>Memory Gallery</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-poppins text-slate-100">
            Treasured Moments
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-3">
            A visual collection of smiles, travels, and unforgettable memories.
          </p>
        </div>

        {/* Coming Soon Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-8 sm:p-12 border border-purple-500/40 shadow-2xl text-center max-w-3xl mx-auto relative overflow-hidden bg-gradient-to-r from-purple-900/30 via-slate-900/80 to-cyan-900/30 mb-12"
        >
          <div className="w-16 h-16 rounded-full glass-card border border-purple-400/40 flex items-center justify-center text-amber-400 text-3xl mx-auto mb-6 shadow-xl animate-pulse">
            <FaCamera />
          </div>

          <span className="px-4 py-1.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-xs font-bold text-purple-300 uppercase tracking-widest">
            📸 Coming Soon
          </span>

          <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white mt-4">
            Memory Gallery Coming Soon!
          </h3>

          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto font-light mt-3 leading-relaxed">
            Please send photos to <strong className="text-purple-300 font-semibold">Sulthan (Sulu)</strong> so we can complete this memory gallery together!
          </p>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
            <button
              onClick={handleSendPhotoNotice}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-white glass-button shadow-xl hover:scale-105 transition-transform"
            >
              <FaPaperPlane className="text-amber-300" />
              <span>Send Photos to Sulu to Complete Gallery</span>
            </button>
          </div>

          {photoSentToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 inline-block px-5 py-2.5 rounded-full bg-slate-900 border border-purple-500/40 text-xs font-semibold text-purple-300 shadow-xl"
            >
              💖 Message noted! Send your favorite photos to Sulu to add them here.
            </motion.div>
          )}
        </motion.div>

        {/* Coming Soon Placeholder Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Sunlit Laughs", desc: "Photo coming soon from Sulu & Ponnu" },
            { title: "Coffee & Deep Talks", desc: "Photo coming soon" },
            { title: "Road Trips & Songs", desc: "Photo coming soon" },
            { title: "Celebrating Milestones", desc: "Photo coming soon" },
            { title: "Cozy Evenings", desc: "Photo coming soon" },
            { title: "Spontaneous Adventures", desc: "Photo coming soon" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card rounded-3xl p-8 border border-purple-500/20 shadow-xl flex flex-col items-center justify-center text-center h-64 hover:border-purple-400/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-full glass-card border border-white/10 flex items-center justify-center text-purple-400 text-xl mb-4 group-hover:scale-110 transition-transform">
                <FaHeart className="text-amber-400 animate-pulse" />
              </div>
              <h4 className="text-lg font-bold font-poppins text-slate-100">
                {item.title}
              </h4>
              <p className="text-xs text-slate-400 mt-1 font-light">
                {item.desc}
              </p>
              <span className="mt-4 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-purple-500/10 text-purple-300 border border-purple-500/20">
                📸 Slot Reserved
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
