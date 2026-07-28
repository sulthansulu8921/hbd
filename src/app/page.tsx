"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import BackgroundEffects from "@/components/BackgroundEffects";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import DayUnlockGrid from "@/components/DayUnlockGrid";
import FriendshipSection from "@/components/FriendshipSection";
import TimelineSection from "@/components/TimelineSection";
import QuotesCarousel from "@/components/QuotesCarousel";
import MemoryGallery from "@/components/MemoryGallery";
import WishWall from "@/components/WishWall";
import SurpriseSection from "@/components/SurpriseSection";
import { FaHeart } from "react-icons/fa";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <>
      {!loadingComplete && <Loader onComplete={() => setLoadingComplete(true)} />}

      <div className={`relative min-h-screen ${!loadingComplete ? "opacity-0" : "opacity-100 transition-opacity duration-1000"}`}>
        <BackgroundEffects />
        <Navbar />

        <main className="relative z-10 space-y-12">
          <Hero />
          <Countdown />
          <DayUnlockGrid />
          <FriendshipSection />
          <TimelineSection />
          <QuotesCarousel />
          <MemoryGallery />
          <WishWall />
          <SurpriseSection />
        </main>

        {/* Footer */}
        <footer className="relative z-10 py-12 px-4 border-t border-slate-800/80 text-center no-print">
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <span>Crafted with</span>
              <FaHeart className="text-purple-400 animate-pulse" />
              <span>by <strong className="text-purple-300 font-semibold">Sulthan (Sulu)</strong> for my Favorite Person</span>
            </div>
            <p className="text-xs text-slate-500">
              A Birthday Journey • Celebrating Platonic Friendship, Appreciation & Gratitude
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
