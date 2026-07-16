"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface LoadingScreenProps {
  onEnter: (enableAudio: boolean) => void;
}

const loadingTexts = [
  "Gathering moments...",
  "Mapping Chennai coordinates...",
  "Preparing flight logs...",
  "Calibrating Winnipeg snowfall...",
  "Tuning the guitar chords...",
  "Aligning the Northern Lights...",
  "Ready for takeoff..."
];

export default function LoadingScreen({ onEnter }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Simulated progress loading
  useEffect(() => {
    const duration = 3500; // 3.5 seconds
    const intervalTime = 40;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => setIsLoaded(true), 500);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  // Cycle through loading texts
  useEffect(() => {
    if (isLoaded) return;
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 800);

    return () => clearInterval(textInterval);
  }, [isLoaded]);

  const handleEnter = (enableAudio: boolean) => {
    setIsFadingOut(true);
    setTimeout(() => {
      onEnter(enableAudio);
    }, 800); // match exit transition duration
  };

  return (
    <AnimatePresence>
      {!isFadingOut && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030305] text-white"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-radial-gradient from-rose-500/5 to-transparent pointer-events-none" />

          <div className="relative z-10 w-full max-w-md px-6 text-center">
            {/* Title / Intro */}
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif text-3xl sm:text-4xl tracking-widest text-gradient-rose mb-2 font-light"
            >
              JOURNEY TO YOU
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-xs tracking-[0.2em] text-slate-400 mb-12 uppercase"
            >
              A Scroll-Driven Cinematic Memoir
            </motion.p>

            {/* Main Interactive Loading Area */}
            {!isLoaded ? (
              <div className="flex flex-col items-center">
                {/* Circular Loader */}
                <div className="relative w-24 h-24 mb-8">
                  {/* Outer circle */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="2"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke="#fda4af"
                      strokeWidth="2.5"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 42}
                      strokeDashoffset={2 * Math.PI * 42 * (1 - progress / 100)}
                      transition={{ ease: "easeInOut" }}
                    />
                  </svg>
                  {/* Progress Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-light tracking-wider font-mono text-pink-200">
                      {progress}%
                    </span>
                  </div>
                </div>

                {/* Loading status text */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={textIndex}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm font-light text-slate-300 italic h-6"
                  >
                    {loadingTexts[textIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <p className="text-sm text-slate-300 font-light mb-8 max-w-xs">
                  The story is ready. For the most emotional and immersive experience, we recommend enabling sound.
                </p>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <button
                    onClick={() => handleEnter(true)}
                    className="glass-panel group flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-pink-500/30 hover:border-pink-400 text-white font-medium transition-all duration-300 shadow-[0_0_15px_rgba(244,63,94,0.15)] hover:shadow-[0_0_25px_rgba(244,63,94,0.3)] bg-gradient-to-r from-rose-500/10 to-pink-500/10 text-sm tracking-wider uppercase hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <Volume2 className="w-4 h-4 text-pink-300 group-hover:scale-110 transition-transform" />
                    <span>Enter with Audio</span>
                  </button>

                  <button
                    onClick={() => handleEnter(false)}
                    className="glass-panel-light flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all duration-300 text-sm tracking-wider uppercase hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <VolumeX className="w-4 h-4" />
                    <span>Enter Silent</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Cinematic subtle borders */}
          <div className="absolute inset-y-8 inset-x-8 border border-white/[0.02] pointer-events-none rounded-2xl hidden sm:block" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
