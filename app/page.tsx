"use client";

import { useState, useEffect, useRef } from "react";
import { useLenis } from "@/hooks/useLenis";
import { SceneConfig } from "@/data/scenes";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import SceneScroller from "@/components/SceneScroller";
import Memories from "@/components/Memories";
import LoveLetter from "@/components/LoveLetter";
import ProposalSection from "@/components/ProposalSection";
import { Volume2, VolumeX, Music } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [enableScroll, setEnableScroll] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [storyCompleted, setStoryCompleted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize Lenis smooth scrolling when loading finishes and scroll is enabled
  useLenis(enableScroll);

  // Audio setup
  useEffect(() => {
    // Create audio element
    const audio = new Audio("https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-2384.mp3");
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleEnter = (enableAudio: boolean) => {
    setLoading(false);
    setEnableScroll(true);
    setAudioEnabled(enableAudio);

    if (enableAudio && audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Audio autoplay failed:", err);
      });
    }
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (audioEnabled) {
      audioRef.current.pause();
      setAudioEnabled(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Audio play failed:", err);
      });
      setAudioEnabled(true);
    }
  };

  const handleSceneChange = (scene: SceneConfig) => {
    if (scene) {
      // Scene transitioned successfully
    }
  };

  const handleStoryComplete = () => {
    setStoryCompleted(true);
  };

  return (
    <main className="relative min-h-screen bg-[#030305] text-white">
      {/* Cinematic Loading Overlay */}
      <LoadingScreen onEnter={handleEnter} />

      {!loading && (
        <>
          {/* Standalone Hero Section at the beginning */}
          <HeroSection />

          {/* Main Cinematic Scroll Story */}
          <SceneScroller
            onSceneChange={handleSceneChange}
            onComplete={handleStoryComplete}
          />

          {/* Post-Scroll Sections */}
          <AnimatePresence>
            {storyCompleted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2 }}
                className="w-full flex flex-col"
              >
                {/* memories section */}
                <Memories />

                {/* Love letter section */}
                <LoveLetter />

                {/* Proposal Section */}
                <ProposalSection />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Audio Control Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="fixed bottom-6 left-6 z-40"
          >
            <button
              onClick={toggleAudio}
              className="glass-panel flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium tracking-wider uppercase border border-white/10 hover:border-pink-500/30 text-slate-300 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                  <Music className="w-3 h-3 text-pink-300 animate-bounce" />
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-slate-400 text-[10px]">Muted</span>
                </>
              )}
            </button>
          </motion.div>
        </>
      )}
    </main>
  );
}
