"use client";

import { useState, useEffect, useRef } from "react";
import { FaMusic, FaVolumeMute, FaVolumeUp, FaPlay, FaPause, FaBolt } from "react-icons/fa";

// Frequencies for "Happy Birthday Dear Ponnu"
const HAPPY_BIRTHDAY_NOTES = [
  // Line 1: Happy Birthday to You
  { note: 392.00, duration: 0.35, chord: [261.63, 329.63] }, // G4 - Hap-
  { note: 392.00, duration: 0.35, chord: [261.63, 329.63] }, // G4 - py
  { note: 440.00, duration: 0.70, chord: [261.63, 392.00] }, // A4 - Birth-
  { note: 392.00, duration: 0.70, chord: [261.63, 392.00] }, // G4 - day
  { note: 523.25, duration: 0.70, chord: [261.63, 329.63, 523.25] }, // C5 - to
  { note: 493.88, duration: 1.00, chord: [246.94, 329.63, 493.88] }, // B4 - You!

  // Line 2: Happy Birthday to You
  { note: 392.00, duration: 0.35, chord: [196.00, 246.94] }, // G4 - Hap-
  { note: 392.00, duration: 0.35, chord: [196.00, 246.94] }, // G4 - py
  { note: 440.00, duration: 0.70, chord: [196.00, 293.66] }, // A4 - Birth-
  { note: 392.00, duration: 0.70, chord: [196.00, 293.66] }, // G4 - day
  { note: 587.33, duration: 0.70, chord: [196.00, 293.66, 587.33] }, // D5 - to
  { note: 523.25, duration: 1.00, chord: [261.63, 329.63, 523.25] }, // C5 - You!

  // Line 3: Happy Birthday Dear Ponnu!
  { note: 392.00, duration: 0.35, chord: [220.00, 329.63] }, // G4 - Hap-
  { note: 392.00, duration: 0.35, chord: [220.00, 329.63] }, // G4 - py
  { note: 783.99, duration: 0.70, chord: [220.00, 440.00, 783.99] }, // G5 - Birth-
  { note: 659.25, duration: 0.70, chord: [174.61, 349.23, 659.25] }, // E5 - day
  { note: 523.25, duration: 0.70, chord: [174.61, 261.63, 523.25] }, // C5 - Dear
  { note: 493.88, duration: 0.70, chord: [196.00, 246.94, 493.88] }, // B4 - Pon-
  { note: 440.00, duration: 1.00, chord: [220.00, 329.63, 440.00] }, // A4 - nu!

  // Line 4: Happy Birthday to You!
  { note: 698.46, duration: 0.35, chord: [174.61, 349.23] }, // F5 - Hap-
  { note: 698.46, duration: 0.35, chord: [174.61, 349.23] }, // F5 - py
  { note: 659.25, duration: 0.70, chord: [261.63, 329.63] }, // E5 - Birth-
  { note: 523.25, duration: 0.70, chord: [261.63, 392.00] }, // C5 - day
  { note: 587.33, duration: 0.70, chord: [196.00, 293.66, 587.33] }, // D5 - to
  { note: 523.25, duration: 1.40, chord: [261.63, 329.63, 392.00, 523.25] }, // C5 - You!
];

const FIXED_SPEED = 1.8;

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [showControls, setShowControls] = useState(true);
  const [currentLyrics, setCurrentLyrics] = useState("⚡ 1.8x Happy Birthday Ponnu!");
  const [hasInteracted, setHasInteracted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isMelodyRunning = useRef(false);
  const melodyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const audioTrackUrl = "https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a7b1fa.mp3";

  // Synthesize "Happy Birthday Dear Ponnu" melody using Web Audio API
  const startBirthdayMelodySynth = () => {
    if (isMelodyRunning.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      isMelodyRunning.current = true;
      let noteIndex = 0;

      const lyricsMap = [
        "🎶 Happy...", "🎶 Birthday...", "🎶 To...", "🎶 You...", "🎶 Happy...",
        "🎶 Birthday...", "🎶 To...", "🎶 You...", "🎶 Happy...", "🎶 Birthday...",
        "🎉 DEAR PONNU! 🎉", "🎶 Happy...", "🎶 Birthday...", "🎶 To...", "❤️ YOU! ❤️"
      ];

      const playNextNote = () => {
        if (!isMelodyRunning.current || !audioCtxRef.current || audioCtxRef.current.state === "closed") return;

        const currentNote = HAPPY_BIRTHDAY_NOTES[noteIndex % HAPPY_BIRTHDAY_NOTES.length];
        const lyricIndex = Math.floor(noteIndex / 1.6) % lyricsMap.length;
        setCurrentLyrics(lyricsMap[lyricIndex] || "🎉 Happy Birthday Ponnu! 🎉");

        const scaledDuration = currentNote.duration / FIXED_SPEED;

        // Main melody oscillator
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(currentNote.note, ctx.currentTime);

        noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
        noteGain.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.02);
        noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + scaledDuration * 0.95);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + scaledDuration);

        // Harmonizing background chord notes
        if (currentNote.chord) {
          currentNote.chord.forEach((freq) => {
            const chordOsc = ctx.createOscillator();
            const chordGain = ctx.createGain();

            chordOsc.type = "sine";
            chordOsc.frequency.setValueAtTime(freq, ctx.currentTime);

            chordGain.gain.setValueAtTime(0.001, ctx.currentTime);
            chordGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03);
            chordGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + scaledDuration);

            chordOsc.connect(chordGain);
            chordGain.connect(masterGain);

            chordOsc.start(ctx.currentTime);
            chordOsc.stop(ctx.currentTime + scaledDuration);
          });
        }

        noteIndex++;
        const nextDelay = scaledDuration * 1000;
        melodyTimeoutRef.current = setTimeout(playNextNote, nextDelay);
      };

      playNextNote();
    } catch (e) {
      console.log("Audio Context Error", e);
    }
  };

  const stopBirthdayMelodySynth = () => {
    isMelodyRunning.current = false;
    if (melodyTimeoutRef.current) {
      clearTimeout(melodyTimeoutRef.current);
      melodyTimeoutRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const startAudioPlayback = () => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.playbackRate = FIXED_SPEED;
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {
          startBirthdayMelodySynth();
          setIsPlaying(true);
          setHasInteracted(true);
        });
    } else {
      startBirthdayMelodySynth();
      setIsPlaying(true);
      setHasInteracted(true);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopBirthdayMelodySynth();
      setIsPlaying(false);
      setCurrentLyrics("🎵 Song Paused");
    } else {
      startAudioPlayback();
    }
  };

  // Enable audio automatically on page load or any interaction
  useEffect(() => {
    const triggerAudio = () => {
      startAudioPlayback();
    };

    // Attempt direct play
    triggerAudio();

    // Universal gesture unlock for browsers restricting unprompted audio
    const handleGlobalUserInteraction = () => {
      triggerAudio();
      window.removeEventListener("click", handleGlobalUserInteraction);
      window.removeEventListener("touchstart", handleGlobalUserInteraction);
      window.removeEventListener("scroll", handleGlobalUserInteraction);
      window.removeEventListener("keydown", handleGlobalUserInteraction);
    };

    window.addEventListener("click", handleGlobalUserInteraction);
    window.addEventListener("touchstart", handleGlobalUserInteraction);
    window.addEventListener("scroll", handleGlobalUserInteraction);
    window.addEventListener("keydown", handleGlobalUserInteraction);

    return () => {
      window.removeEventListener("click", handleGlobalUserInteraction);
      window.removeEventListener("touchstart", handleGlobalUserInteraction);
      window.removeEventListener("scroll", handleGlobalUserInteraction);
      window.removeEventListener("keydown", handleGlobalUserInteraction);
      stopBirthdayMelodySynth();
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.playbackRate = FIXED_SPEED;
    }
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 no-print">
      <audio
        ref={audioRef}
        src={audioTrackUrl}
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
      />

      <div className="relative flex flex-col sm:flex-row items-end sm:items-center gap-2">
        {/* Controls & Lyrics Bar */}
        {(showControls || isPlaying) && (
          <div className="flex items-center gap-3 glass-card px-4 py-2.5 rounded-full border border-purple-500/40 animate-fade-in shadow-2xl bg-slate-900/90 backdrop-blur-md">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 whitespace-nowrap">
              <FaMusic className="animate-spin text-purple-400" />
              <span>{currentLyrics}</span>
            </span>

            {/* Fixed 1.8x Speed Indicator */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-900/80 border border-purple-400/40 text-[11px] font-extrabold text-cyan-300">
              <FaBolt className="text-amber-300 text-[10px]" />
              <span>1.8x Speed</span>
            </span>

            {/* Volume Slider */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 sm:w-20 accent-amber-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              title="Volume"
            />
          </div>
        )}

        {/* Main Floating Button */}
        <button
          onClick={togglePlay}
          className={`flex items-center gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 shadow-2xl border ${
            isPlaying
              ? "bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white border-amber-300 shadow-purple-500/50 animate-pulse"
              : "bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-purple-500/40 hover:border-purple-400"
          }`}
          aria-label="Play 1.8x Speed Happy Birthday Song"
        >
          {isPlaying ? (
            <>
              <FaPause className="text-amber-300 text-xs sm:text-sm" />
              <span className="font-poppins">Pause Song (1.8x)</span>
              <FaVolumeUp className="text-amber-300 text-xs ml-1" />
            </>
          ) : (
            <>
              <FaPlay className="text-amber-300 text-xs sm:text-sm" />
              <span className="font-poppins">Play Birthday Song (1.8x) ⚡</span>
              <FaVolumeMute className="text-slate-400 text-xs ml-1" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
