"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { INITIAL_STICKY_NOTES, StickyNote } from "@/data/birthdayData";
import { FaStickyNote, FaPlus, FaPaperPlane } from "react-icons/fa";

export default function WishWall() {
  const [notes, setNotes] = useState<StickyNote[]>(INITIAL_STICKY_NOTES);
  const [newText, setNewText] = useState("");
  const [newSender, setNewSender] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const colors = [
      "bg-purple-900/60 html.light:bg-purple-100 border-purple-500/50 html.light:border-purple-300 text-purple-200 html.light:text-purple-950",
      "bg-cyan-900/60 html.light:bg-cyan-100 border-cyan-500/50 html.light:border-cyan-300 text-cyan-200 html.light:text-cyan-950",
      "bg-amber-900/60 html.light:bg-amber-100 border-amber-500/50 html.light:border-amber-300 text-amber-200 html.light:text-amber-950",
      "bg-emerald-900/60 html.light:bg-emerald-100 border-emerald-500/50 html.light:border-emerald-300 text-emerald-200 html.light:text-emerald-950",
    ];

    const rotations = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3"];

    const newNote: StickyNote = {
      id: `custom-${Date.now()}`,
      sender: newSender.trim() || "Well-wisher",
      text: newText.trim(),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: rotations[Math.floor(Math.random() * rotations.length)],
    };

    setNotes([newNote, ...notes]);
    setNewText("");
    setNewSender("");
    setShowAddForm(false);
  };

  return (
    <section id="wishes" className="py-16 sm:py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-amber-500/30 text-xs font-semibold text-amber-300 uppercase tracking-widest mb-4">
            <FaStickyNote />
            <span>Wish Wall</span>
          </div>

          <h2 className="text-2xl sm:text-5xl font-bold font-poppins text-slate-100 px-2">
            Notes of Appreciation
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-base mt-2 sm:mt-3 px-4">
            Handwritten notes of gratitude, warm thoughts, and birthday blessings.
          </p>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold glass-button text-white shadow-xl"
          >
            <FaPlus className="text-amber-300" />
            <span>{showAddForm ? "Close Form" : "Post a Wish Note"}</span>
          </button>
        </div>

        {/* Add Note Form */}
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddNote}
            className="max-w-md mx-auto mb-12 glass-card rounded-3xl p-6 border border-purple-500/30 shadow-2xl space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-100 font-poppins">
              Write a Note
            </h3>
            <input
              type="text"
              placeholder="Your Name (e.g. Sulthan)"
              value={newSender}
              onChange={(e) => setNewSender(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 html.light:bg-white border border-slate-700 html.light:border-purple-300 text-sm text-slate-100 html.light:text-slate-900 focus:outline-none focus:border-purple-400"
            />
            <textarea
              placeholder="Write your sweet note of appreciation here..."
              rows={3}
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 html.light:bg-white border border-slate-700 html.light:border-purple-300 text-sm text-slate-100 html.light:text-slate-900 focus:outline-none focus:border-purple-400"
              required
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold glass-button text-white"
              >
                <FaPaperPlane className="text-amber-300" />
                <span>Post Note</span>
              </button>
            </div>
          </motion.form>
        )}

        {/* Sticky Notes Pinboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {notes.map((note, index) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className={`p-6 rounded-2xl border ${note.color} ${note.rotation} shadow-xl flex flex-col justify-between min-h-[180px] transition-all duration-300 backdrop-blur-md`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="w-3 h-3 rounded-full bg-red-400/60 shadow-inner" />
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">
                  Sticky Note
                </span>
              </div>

              <p className="text-sm font-light leading-relaxed italic my-auto">
                "{note.text}"
              </p>

              <div className="mt-4 pt-2 border-t border-white/20 text-right">
                <span className="text-xs font-semibold font-poppins">
                  — {note.sender}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
