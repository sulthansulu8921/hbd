"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MEMORY_GALLERY_ITEMS, MemoryItem } from "@/data/birthdayData";
import { FaImages, FaHeart, FaExpand, FaTimes, FaCamera, FaPaperPlane } from "react-icons/fa";

export default function MemoryGallery() {
  const [selectedImage, setSelectedImage] = useState<MemoryItem | null>(null);
  const [photoSentToast, setPhotoSentToast] = useState(false);

  const handleSendPhotoNotice = () => {
    setPhotoSentToast(true);
    setTimeout(() => setPhotoSentToast(false), 4000);
  };

  return (
    <section id="gallery" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-xs font-semibold text-cyan-300 uppercase tracking-widest mb-4">
            <FaImages />
            <span>Memory Gallery</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-poppins text-slate-100">
            Treasured Moments
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-3">
            A celebration of Hiba Fathima (Ponnu)—capturing smiles, elegance, and unforgettable memories.
          </p>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8">
          {MEMORY_GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl group flex flex-col justify-between cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              {/* Photo Frame Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-900/80">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-purple-300 border border-purple-500/40 backdrop-blur-md shadow-lg">
                    {item.category}
                  </span>
                </div>

                {/* Expand Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-purple-950/30 backdrop-blur-[2px]">
                  <div className="w-12 h-12 rounded-full glass-card border border-white/30 flex items-center justify-center text-white text-lg shadow-xl transform scale-75 group-hover:scale-100 transition-transform">
                    <FaExpand />
                  </div>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-6 bg-slate-900/60 border-t border-purple-500/20">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold font-poppins text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <FaHeart className="text-amber-400 group-hover:scale-125 transition-transform" />
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit More Photos Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/30 shadow-2xl text-center max-w-3xl mx-auto relative overflow-hidden bg-gradient-to-r from-purple-900/20 via-slate-900/80 to-cyan-900/20"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl glass-card border border-purple-400/40 flex items-center justify-center text-amber-400 text-xl shrink-0 shadow-lg">
                <FaCamera />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold font-poppins text-white">
                  Have more photos of Ponnu?
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 font-light">
                  Send your favorite photos to <strong className="text-purple-300 font-semibold">Sulthan (Sulu)</strong> to add them to this gallery!
                </p>
              </div>
            </div>

            <button
              onClick={handleSendPhotoNotice}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white glass-button shadow-xl shrink-0 hover:scale-105 transition-transform"
            >
              <FaPaperPlane className="text-amber-300" />
              <span>Send Photos to Sulu</span>
            </button>
          </div>

          {photoSentToast && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 inline-block px-5 py-2 rounded-full bg-slate-900 border border-purple-500/40 text-xs font-semibold text-purple-300 shadow-xl"
            >
              💖 Message noted! Send your favorite photos to Sulu to expand this collection.
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full max-h-[90vh] glass-card border border-purple-500/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col bg-slate-900"
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 border border-white/20 flex items-center justify-center text-white hover:bg-slate-800 transition-colors shadow-lg"
              >
                <FaTimes />
              </button>

              {/* Modal Image */}
              <div className="relative flex-1 overflow-hidden bg-black flex items-center justify-center min-h-[300px] max-h-[65vh]">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Modal Info */}
              <div className="p-6 sm:p-8 bg-slate-900 border-t border-purple-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {selectedImage.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-amber-300">
                    <FaHeart />
                    <span>Hiba Fathima (Ponnu)</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white mt-2">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed font-light">
                  {selectedImage.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
