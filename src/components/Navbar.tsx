"use client";

import { useState } from "react";
import { FaSun, FaMoon, FaShareAlt, FaCheck, FaHeart, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("dark");
      root.classList.add("light");
      setIsDark(false);
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
      setIsDark(true);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-8 py-3 sm:py-4 no-print">
      <div className="max-w-6xl mx-auto glass-card rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between shadow-xl border border-white/10">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 font-poppins font-bold text-sm sm:text-lg text-slate-100 shrink-0">
          <FaHeart className="text-purple-400 text-xs sm:text-sm animate-pulse" />
          <span className="truncate max-w-[170px] sm:max-w-none">Ponnu's Birthday Journey</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a href="#countdown" className="hover:text-purple-400 transition-colors">
            Countdown
          </a>
          <a href="#unlocks" className="hover:text-purple-400 transition-colors">
            15 Days
          </a>
          <a href="#traits" className="hover:text-purple-400 transition-colors">
            Traits
          </a>
          <a href="#timeline" className="hover:text-purple-400 transition-colors">
            Timeline
          </a>
          <a href="#gallery" className="hover:text-purple-400 transition-colors">
            Gallery
          </a>
          <a href="#wishes" className="hover:text-purple-400 transition-colors">
            Wish Wall
          </a>
        </nav>

        {/* Controls: Theme toggle, Share & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 sm:p-2.5 rounded-full glass-card hover:border-purple-400 text-slate-300 hover:text-white transition-all text-xs sm:text-sm"
            aria-label="Toggle Theme Mode"
            title="Toggle Light / Dark Mode"
          >
            {isDark ? <FaSun className="text-amber-400" /> : <FaMoon className="text-purple-400" />}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full glass-card hover:border-cyan-400 text-xs font-medium text-slate-200 transition-all"
            title="Share Website"
          >
            {copied ? (
              <>
                <FaCheck className="text-emerald-400" />
                <span className="text-emerald-400 text-[11px] sm:text-xs">Copied!</span>
              </>
            ) : (
              <>
                <FaShareAlt className="text-cyan-400 text-xs" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full glass-card text-slate-300 hover:text-white transition-all text-sm"
            aria-label="Open Mobile Menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 max-w-6xl mx-auto glass-card rounded-3xl p-5 border border-purple-500/30 shadow-2xl flex flex-col gap-3 text-center text-sm font-medium text-slate-200 animate-fade-in">
          <a
            href="#countdown"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400 border-b border-slate-800/60"
          >
            ⏳ Countdown
          </a>
          <a
            href="#unlocks"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400 border-b border-slate-800/60"
          >
            📅 15 Days Unlocks
          </a>
          <a
            href="#traits"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400 border-b border-slate-800/60"
          >
            ✨ Amazing Traits
          </a>
          <a
            href="#timeline"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400 border-b border-slate-800/60"
          >
            📜 Milestone Timeline
          </a>
          <a
            href="#gallery"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400 border-b border-slate-800/60"
          >
            📸 Memory Gallery
          </a>
          <a
            href="#wishes"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-purple-400"
          >
            💌 Wish Wall
          </a>
        </div>
      )}
    </header>
  );
}
