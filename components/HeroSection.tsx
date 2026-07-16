"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.95;
      videoRef.current.play().catch(() => {
        // Autoplay blocked fallback is fine
      });
    }
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black select-none">
      {/* Background Video (Modern Bedroom) */}
      <video
        ref={videoRef}
        src="/videos/Inside_a_modern_bedroom_the_m.mp4"
        className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
        muted
        loop
        playsInline
      />

      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-[#030305]/60 z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030305_95%)] z-[1] pointer-events-none opacity-85" />
      <div className="absolute inset-0 bg-radial-gradient from-rose-500/5 via-transparent to-transparent z-[2] mix-blend-screen opacity-70 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-6 md:px-12 flex flex-col items-center text-center">
        {/* Location Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-1.5 px-4 py-1.5 mb-6 rounded-full glass-panel-light text-pink-200 border border-white/5 shadow-sm text-xs tracking-wider uppercase font-medium"
        >
          <MapPin className="w-3.5 h-3.5 text-pink-400" />
          <span>Chennai ──✈── Winnipeg</span>
        </motion.div>

        {/* Subtitle */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-xs md:text-sm tracking-[0.3em] text-pink-300 font-semibold uppercase mb-4"
        >
          A Cinematic Memoir
        </motion.span>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl text-gradient-rose font-medium tracking-wide mb-6 leading-tight max-w-3xl"
        >
          Journey To You
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="text-sm md:text-base lg:text-lg text-slate-300 max-w-2xl font-light leading-relaxed mb-8"
        >
          Two different lives, thousands of miles apart. A story of warmth, cold, and a dream that crossed continents.
        </motion.p>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 animate-bounce text-slate-400"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase font-light">Scroll to Begin</span>
        <ChevronDown className="w-4 h-4 text-pink-400" />
      </motion.div>
    </section>
  );
}
