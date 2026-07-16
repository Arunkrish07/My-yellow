"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const fullText = `To My Dearest,

From the warm, bustling sea-breezes of Chennai, where our journey first took root, to the quiet, snow-draped landscapes of Winnipeg... every single mile has been worth it. 

Distance proved to be nothing but a brief test, and the freezing Canadian cold is nothing compared to the warmth you bring into my life. Every thought of you kept me cozy through the frostiest nights.

I look back at our Marina beach walks, our late-night tea talks, and now our lakeside sunset songs in Manitoba, and I realize: every path I took, every decision I made, was simply leading me to you. You are my home, my anchor, and my greatest adventure.

Now, under this vast sky, I want to take the ultimate step. I want to build a lifetime of chapters with you.

With all my love,
Always and Forever.`;

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [typedText, setTypedText] = useState("");

  // Typewriter effect when the letter is shown
  useEffect(() => {
    if (!showFullLetter) {
      setTypedText("");
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 25); // typing speed

    return () => clearInterval(interval);
  }, [showFullLetter]);

  const handleEnvelopeClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Wait for flap animation to complete, then slide letter up, then show full modal
      setTimeout(() => {
        setShowFullLetter(true);
      }, 1200);
    }
  };

  return (
    <section className="relative min-h-screen py-24 flex flex-col items-center justify-center bg-[#030305] overflow-hidden px-6">
      {/* Background Starry Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.03),transparent_50%)] pointer-events-none" />

      {/* Title */}
      {!showFullLetter && (
        <div className="text-center mb-16 relative z-10">
          <span className="text-xs md:text-sm tracking-[0.2em] text-pink-300 font-semibold uppercase mb-3 block">
            A Sealed Message
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-gradient-rose font-medium">
            Written from the Heart
          </h2>
          <p className="text-slate-400 text-sm mt-3 font-light">
            Click on the wax seal to open this letter.
          </p>
        </div>
      )}

      {/* Envelope Container (3D perspective) */}
      {!showFullLetter && (
        <div 
          onClick={handleEnvelopeClick}
          className="relative w-80 h-52 sm:w-[420px] sm:h-[280px] bg-[#2b181c] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-pointer select-none group border border-rose-950/40"
          style={{ perspective: "1000px" }}
        >
          {/* Top Flap */}
          <div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#3a2026] rounded-t-lg border-b border-rose-900/20 origin-top transition-transform duration-1000 ease-in-out z-30"
            style={{
              clipPath: "polygon(0 0, 50% 100%, 100% 0)",
              transform: isOpen ? "rotateX(180deg) translateY(1px)" : "rotateX(0deg)",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          />

          {/* Letter Peek-out Paper */}
          <div
            className="absolute inset-x-6 bottom-4 h-[80%] bg-[#fcfbf7] rounded border border-amber-100 p-4 transition-transform duration-1000 ease-in-out z-10 shadow-[0_-5px_15px_rgba(0,0,0,0.15)]"
            style={{
              transform: isOpen ? "translateY(-50%)" : "translateY(0%)",
            }}
          >
            <div className="w-full h-full border border-dashed border-rose-200/50 p-2 flex flex-col justify-between">
              <div className="h-2 w-1/3 bg-rose-100 rounded" />
              <div className="h-2 w-full bg-slate-100 rounded" />
              <div className="h-2 w-5/6 bg-slate-100 rounded" />
              <div className="h-2 w-full bg-slate-100 rounded" />
              <div className="h-2 w-2/3 bg-slate-100 rounded" />
            </div>
          </div>

          {/* Left Flap */}
          <div
            className="absolute left-0 inset-y-0 w-1/2 bg-[#301a1f] rounded-l-lg z-20"
            style={{
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
            }}
          />

          {/* Right Flap */}
          <div
            className="absolute right-0 inset-y-0 w-1/2 bg-[#301a1f] rounded-r-lg z-20"
            style={{
              clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
            }}
          />

          {/* Bottom Flap */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#2d181d] rounded-b-lg z-25"
            style={{
              clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
            }}
          />

          {/* Wax Seal */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-700 hover:scale-110"
            style={{
              transform: isOpen ? "translate(-50%, 100px) scale(0)" : "translate(-50%, -50%)",
              opacity: isOpen ? 0 : 1,
            }}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-700 rounded-full flex items-center justify-center shadow-[0_4px_10px_rgba(244,63,94,0.4)] border border-rose-400/40 relative">
              {/* Inner ring */}
              <div className="absolute inset-1.5 border border-dashed border-rose-300/30 rounded-full" />
              <Heart className="w-6 h-6 text-pink-100 fill-pink-100/20 animate-pulse" />
            </div>
          </div>
        </div>
      )}

      {/* Full screen unfolded letter */}
      <AnimatePresence>
        {showFullLetter && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-2xl bg-[#faf9f5] border border-amber-200/50 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.7)] p-8 md:p-12 relative z-40 text-slate-800 font-sans tracking-wide leading-relaxed overflow-hidden"
          >
            {/* Subtle vintage texture overlay */}
            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(at_0%_0%,#000_1px,transparent_1px),radial-gradient(at_100%_100%,#000_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            <div className="relative z-10 flex flex-col justify-between min-h-[400px]">
              {/* Calligraphy header font */}
              <div className="font-serif text-[#4c1d24] text-lg font-semibold tracking-wide border-b border-rose-100 pb-4 mb-6">
                Journey Log -- An Unbroken Promise
              </div>

              {/* Typing content */}
              <div className="whitespace-pre-line text-sm md:text-base font-light text-slate-700 italic flex-grow">
                {typedText}
                <span className="inline-block w-1.5 h-4 bg-pink-500 animate-pulse ml-0.5" />
              </div>

              {/* Signoff */}
              <div className="mt-8 border-t border-rose-100 pt-6 flex justify-between items-center">
                <span className="text-[10px] text-slate-400 font-mono">DATED: JULY 2026</span>
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
