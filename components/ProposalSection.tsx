"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles } from "lucide-react";

interface Lantern {
  id: number;
  x: number; // percentage width
  size: number;
  speed: number;
  delay: number;
}

export default function ProposalSection() {
  const [hasAccepted, setHasAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  // Evade cursor logic for "No" button
  const handleNoHover = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnRect = noButtonRef.current.getBoundingClientRect();

    // Safe boundaries to prevent button going off-screen or out of the card
    const maxX = containerRect.width - btnRect.width - 40;
    const maxY = containerRect.height - btnRect.height - 40;

    // Calculate a random position inside container
    let randomX = Math.random() * maxX - (containerRect.width / 2 - btnRect.width / 2);
    let randomY = Math.random() * maxY - (containerRect.height / 2 - btnRect.height / 2);

    // Make sure it moves by at least 80px so it feels responsive
    if (Math.abs(randomX - noButtonPosition.x) < 80) {
      randomX += randomX > 0 ? 80 : -80;
    }
    if (Math.abs(randomY - noButtonPosition.y) < 80) {
      randomY += randomY > 0 ? 80 : -80;
    }

    setNoButtonPosition({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  const handleYes = () => {
    setHasAccepted(true);

    // Continuous fireworks celebration
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Launch fireworks at left and right edges
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    // Launch instant center burst
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  // Generate lanterns when proposal is accepted
  useEffect(() => {
    if (!hasAccepted) return;

    // Spawn 15 lanterns
    const newLanterns = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 90 + 5, // 5% to 95%
      size: Math.random() * 20 + 15, // 15px to 35px
      speed: Math.random() * 8 + 6, // 6s to 14s rise time
      delay: Math.random() * 6, // 0 to 6s delay
    }));

    setLanterns(newLanterns);
  }, [hasAccepted]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#050508] overflow-hidden px-6"
    >
      {/* Aurora Borealis Moving Shader Backdrop */}
      <div className="absolute inset-0 bg-black pointer-events-none">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.3),rgba(99,102,241,0.2),transparent_70%)] filter blur-[100px] animate-pulse-slow" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_bottom,rgba(244,63,94,0.15),transparent_60%)] filter blur-[80px]" />
      </div>

      {/* Floating lanterns */}
      {hasAccepted &&
        lanterns.map((l) => (
          <motion.div
            key={l.id}
            initial={{ y: "100vh", opacity: 0, x: `${l.x}vw` }}
            animate={{ y: "-10vh", opacity: [0, 0.8, 0.8, 0] }}
            transition={{
              duration: l.speed,
              delay: l.delay,
              ease: "linear",
              repeat: Infinity,
            }}
            className="absolute z-10 pointer-events-none"
            style={{ width: l.size, height: l.size * 1.4 }}
          >
            {/* Lantern Shape SVG */}
            <svg
              viewBox="0 0 40 60"
              className="w-full h-full drop-shadow-[0_0_12px_rgba(251,146,60,0.6)]"
            >
              {/* Outer Glow */}
              <ellipse cx="20" cy="20" rx="14" ry="18" fill="rgba(251,146,60,0.2)" />
              {/* Lantern Body */}
              <path
                d="M 10 10 Q 20 5 30 10 L 32 38 Q 20 42 8 38 Z"
                fill="url(#lantern-grad)"
              />
              {/* Flame inside */}
              <circle cx="20" cy="30" r="4" fill="#fff" className="animate-pulse" />
              <defs>
                <linearGradient id="lantern-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fca5a5" />
                  <stop offset="50%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#7c2d12" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        ))}

      <AnimatePresence mode="wait">
        {!hasAccepted ? (
          <motion.div
            key="proposal-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="relative z-20 w-full max-w-xl glass-panel rounded-3xl p-8 md:p-12 text-center border border-white/10"
          >
            {/* Heart Icon Ring */}
            <div className="relative w-20 h-20 mx-auto mb-8 flex items-center justify-center rounded-full bg-rose-500/10 border border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
              <Heart className="w-10 h-10 text-rose-400 fill-rose-400/20 animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-rose-400/20 animate-ping opacity-20" />
            </div>

            {/* Header */}
            <h2 className="font-serif text-3xl md:text-5xl text-gradient-rose font-medium tracking-wide mb-6 leading-tight">
              Will You Embark on this Next Adventure with Me?
            </h2>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-10 max-w-sm mx-auto">
              From Chennai to Winnipeg, every step has led us here. Say &ldquo;Yes&rdquo; and let&apos;s begin our forever.
            </p>

            {/* Buttons */}
            <div className="relative flex flex-col sm:flex-row gap-6 w-full justify-center items-center h-16">
              {/* YES Button */}
              <button
                onClick={handleYes}
                className="z-30 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_4px_20px_rgba(244,63,94,0.4)] hover:shadow-[0_4px_30px_rgba(244,63,94,0.6)] text-sm tracking-widest uppercase"
              >
                <span>Yes, I will!</span>
              </button>

              {/* NO Button (Evading) */}
              <motion.button
                ref={noButtonRef}
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                style={{
                  position: noCount > 0 ? "absolute" : "relative",
                  left: noCount > 0 ? `${noButtonPosition.x}px` : "auto",
                  top: noCount > 0 ? `${noButtonPosition.y}px` : "auto",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="px-8 py-3.5 rounded-full glass-panel-light text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200 text-sm tracking-widest uppercase"
              >
                <span>No</span>
              </motion.button>
            </div>

            {/* Playful prompt if they hover "No" multiple times */}
            {noCount > 3 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                className="text-xs text-rose-300 italic mt-6"
              >
                {noCount > 10
                  ? "It is written in the stars, there is only one destination! ✨"
                  : "You're trying to click 'No'? It seems the universe is resisting! 😉"}
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative z-20 w-full max-w-xl glass-panel rounded-3xl p-8 md:p-12 text-center border border-pink-500/20 shadow-[0_0_50px_rgba(244,63,94,0.2)]"
          >
            {/* Sparkles */}
            <div className="absolute -top-6 -left-6 text-yellow-400 animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>
            <div className="absolute -bottom-6 -right-6 text-yellow-400 animate-bounce delay-300">
              <Sparkles className="w-10 h-10" />
            </div>

            {/* Sparkle ring */}
            <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/30">
              <Heart className="w-12 h-12 fill-white animate-pulse" />
            </div>

            {/* Heading */}
            <h2 className="font-serif text-3xl md:text-5xl text-gradient-rose font-medium mb-6 leading-tight">
              She Said Yes! 💖
            </h2>
            
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-8">
              The stars have aligned, the lights are dancing, and our forever has officially begun. Thank you for embarking on this beautiful journey with me.
            </p>

            <div className="border-t border-white/5 pt-6 text-xs text-slate-400 font-mono tracking-widest uppercase">
              Chennai ──✈── Winnipeg ──❤── Forever
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
