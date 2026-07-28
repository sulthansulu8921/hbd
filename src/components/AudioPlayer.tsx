"use client";

import { useState, useEffect, useRef } from "react";
import { FaMusic, FaVolumeMute, FaVolumeUp, FaPlay, FaPause } from "react-icons/fa";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [showControls, setShowControls] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const isSynthRunning = useRef(false);

  // Soft synth chord progression generator (ambient birthday melody)
  const startAmbientSynth = () => {
    if (isSynthRunning.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(volume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Soft warm chords (Cmaj7, Am7, Fmaj7, G7)
      const chords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 349.23], // G7
      ];

      let chordIndex = 0;

      const playChord = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
        const currentChord = chords[chordIndex % chords.length];
        chordIndex++;

        currentChord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Soft attack and release envelope
          noteGain.gain.setValueAtTime(0.001, ctx.currentTime);
          noteGain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 1.5);
          noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.8);

          osc.connect(noteGain);
          noteGain.connect(masterGain);

          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 5);
        });
      };

      playChord();
      const interval = setInterval(playChord, 5000);
      (ctx as unknown as { _interval: NodeJS.Timeout })._interval = interval;
      isSynthRunning.current = true;
    } catch {
      console.log("Audio synthesis context initialisation");
    }
  };

  const stopAmbientSynth = () => {
    if (audioCtxRef.current) {
      if ((audioCtxRef.current as unknown as { _interval: NodeJS.Timeout })._interval) {
        clearInterval((audioCtxRef.current as unknown as { _interval: NodeJS.Timeout })._interval);
      }
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    isSynthRunning.current = false;
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  useEffect(() => {
    return () => {
      stopAmbientSynth();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 no-print">
      <div className="relative flex items-center gap-2">
        {/* Controls popout */}
        {showControls && (
          <div className="flex items-center gap-3 glass-card px-4 py-2 rounded-full border border-purple-500/30 animate-fade-in shadow-xl">
            <span className="text-xs font-medium text-purple-300 flex items-center gap-1.5 whitespace-nowrap">
              <FaMusic className="animate-spin text-purple-400" /> Soft Ambient Chords
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-purple-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              title="Volume"
            />
          </div>
        )}

        {/* Main Floating Button */}
        <button
          onClick={togglePlay}
          onMouseEnter={() => setShowControls(true)}
          className={`flex items-center gap-2 px-4 py-3 rounded-full font-medium text-sm transition-all duration-300 shadow-lg border ${
            isPlaying
              ? "bg-purple-600/90 hover:bg-purple-500 text-white border-purple-400 shadow-purple-500/40 animate-pulse-glow"
              : "bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-700"
          }`}
          aria-label={isPlaying ? "Mute Background Music" : "Play Background Music"}
        >
          {isPlaying ? (
            <>
              <FaPause className="text-sm" />
              <span>Music On</span>
              <FaVolumeUp className="text-purple-300 text-xs ml-1" />
            </>
          ) : (
            <>
              <FaPlay className="text-xs" />
              <span>Music Off</span>
              <FaVolumeMute className="text-slate-400 text-xs ml-1" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
