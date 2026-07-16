"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ChevronDown } from "lucide-react";
import { scenes, SceneConfig } from "@/data/scenes";
import BackgroundVideo from "./BackgroundVideo";

gsap.registerPlugin(ScrollTrigger);

interface SceneScrollerProps {
  onSceneChange: (scene: SceneConfig) => void;
  onComplete: () => void;
}

export default function SceneScroller({ onSceneChange, onComplete }: SceneScrollerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const scrollTrack = scrollTrackRef.current;
    if (!container || !scrollTrack) return;

    // Report initial scene
    onSceneChange(scenes[0]);

    // Force scroll restoration to top on load
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }

    // Set initial opacity for all scenes except the first
    textRefs.current.forEach((el, index) => {
      if (el) {
        gsap.set(el, { opacity: index === 0 ? 1 : 0, y: index === 0 ? 0 : 50 });
      }
    });

    // Create Pin ScrollTrigger
    const pinTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: `+=${scenes.length * 100}%`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        // Map 0-1 scroll progress to scene index
        const progress = self.progress;
        const index = Math.min(
          Math.floor(progress * (scenes.length + 0.5)), // give some padding at the end before completing
          scenes.length - 1
        );

        if (index !== activeIndexRef.current && index >= 0 && index < scenes.length) {
          activeIndexRef.current = index;
          setActiveSceneIndex(index);
          onSceneChange(scenes[index]);
        }

        // Trigger complete callback when we reach the end of the scroller
        if (progress >= 0.99) {
          onComplete();
        }
      },
    });

    // Construct Timeline for Text Crossfades
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollTrack,
        start: "top top",
        end: `+=${scenes.length * 100}%`,
        scrub: 0.8,
      },
    });

    // Generate transitions between scene texts
    scenes.forEach((_, idx) => {
      if (idx === scenes.length - 1) return; // last scene transitions off at complete

      const currentText = textRefs.current[idx];
      const nextText = textRefs.current[idx + 1];

      if (currentText && nextText) {
        // Fade out current text and fade in next text
        tl.to(currentText, {
          opacity: 0,
          y: -40,
          duration: 1,
          ease: "power2.inOut",
        }, `scene-${idx}`)
        .to(nextText, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.inOut",
        }, `scene-${idx}`);
      }
    });

    return () => {
      pinTrigger.kill();
      tl.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [onSceneChange, onComplete]);

  return (
    <div ref={scrollTrackRef} className="relative w-full">
      {/* Pinned Scroller Container */}
      <div
        ref={containerRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
      >
        {/* Cinematic Backdrop Video */}
        <BackgroundVideo currentScene={scenes[activeSceneIndex]} />

        {/* Story Content Overlays */}
        <div className="relative z-10 w-full max-w-4xl px-6 md:px-12 flex flex-col items-center text-center">
          {scenes.map((scene, index) => (
            <div
              key={scene.id}
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className="absolute inset-x-6 md:inset-x-12 flex flex-col items-center justify-center pointer-events-none select-none"
              style={{
                pointerEvents: activeSceneIndex === index ? "auto" : "none",
              }}
            >
              {/* Location Badge */}
              <div className="flex items-center gap-1.5 px-4 py-1.5 mb-6 rounded-full glass-panel-light text-pink-200 border border-white/5 shadow-sm text-xs tracking-wider uppercase font-medium">
                <MapPin className="w-3.5 h-3.5 text-pink-400" />
                <span>{scene.location}</span>
              </div>

              {/* Subtitle */}
              <span className="text-xs md:text-sm tracking-[0.25em] text-pink-300 font-semibold uppercase mb-3">
                {scene.subtitle}
              </span>

              {/* Heading */}
              <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-gradient-rose font-medium tracking-wide mb-6 leading-tight max-w-3xl">
                {scene.heading}
              </h2>

              {/* Description */}
              <p className="text-sm md:text-base lg:text-lg text-slate-300 max-w-2xl font-light leading-relaxed">
                {scene.description}
              </p>
            </div>
          ))}
        </div>

        {/* Side Indicator Bar */}
        <div className="absolute right-6 sm:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3.5">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => {
                // Smooth scroll to target scene offset using window scroll
                const scrollHeight = window.innerHeight;
                window.scrollTo({
                  top: (idx + 1) * scrollHeight,
                  behavior: "smooth",
                });
              }}
              className="group relative flex items-center justify-end"
              aria-label={`Go to scene ${idx + 1}`}
            >
              <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0c0c14]/90 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded text-[10px] tracking-wider text-pink-200 uppercase whitespace-nowrap">
                {scene.subtitle}
              </span>
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  activeSceneIndex === idx
                    ? "w-8 bg-pink-400"
                    : "w-2 bg-white/20 group-hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Bottom Scroll Indicator (only visible on early scenes) */}
        {activeSceneIndex < scenes.length - 1 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-60 animate-bounce text-slate-400">
            <span className="text-[10px] tracking-[0.2em] uppercase font-light">Scroll down to continue</span>
            <ChevronDown className="w-4 h-4 text-pink-400" />
          </div>
        )}
      </div>
    </div>
  );
}
