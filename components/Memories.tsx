"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin } from "lucide-react";

interface Memory {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  note: string;
  rotation: string; // Tailwind rotation class
}

const memoriesList: Memory[] = [
  {
    id: 1,
    title: "Chennai Days",
    date: "September 2024",
    location: "Marina Beach, Chennai",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
    note: "Walking along the warm sands of Marina Beach, laughing at silly jokes while the waves crashed against our feet. The air was warm, and our hearts were full of silent, blossoming dreams.",
    rotation: "-rotate-3",
  },
  {
    id: 2,
    title: "The Late Night Talks",
    date: "November 2024",
    location: "A Cozy Cafe, Chennai",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80",
    note: "Sitting across from you under the dim fairy lights of our favorite spot. This was the night we spoke about the future, realizing we were ready to take the leap, no matter the distance.",
    rotation: "rotate-2",
  },
  {
    id: 3,
    title: "Packing Up Our Lives",
    date: "January 2025",
    location: "Home Sweet Home",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=600&q=80",
    note: "Suitcases half-packed, polaroids on the table. It was emotional folding up Chennai's warmth into bags, but there was a sparks of joy knowing that this ending was just a new beginning.",
    rotation: "-rotate-1",
  },
  {
    id: 4,
    title: "Flying to You",
    date: "February 2025",
    location: "35,000 Feet High",
    image: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=600&q=80",
    note: "Looking out of the airplane window at a sea of golden clouds. I held your photo in my hands, count down the hours until the temperature dropped and I could finally hold you again.",
    rotation: "rotate-3",
  },
  {
    id: 5,
    title: "First Canadian Winter",
    date: "February 2025",
    location: "Winnipeg, Manitoba",
    image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55c?auto=format&fit=crop&w=600&q=80",
    note: "My first breath of Winnipeg air. It was freezing, a complete contrast to Chennai, but the way you wrapped your warm scarf around my neck made the winter feel like spring.",
    rotation: "-rotate-2",
  },
  {
    id: 6,
    title: "The Warmest Bouquet",
    date: "March 2025",
    location: "Assiniboine Park, Winnipeg",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80",
    note: "Strolling through the snow-blanketed paths of the park. You bought a beautiful bouquet of roses, showing me that colors could thrive and shine even in the depth of a white winter.",
    rotation: "rotate-1",
  },
  {
    id: 7,
    title: "Our Lakeside Song",
    date: "May 2025",
    location: "Lake Winnipeg",
    image: "https://images.unsplash.com/photo-1452421820064-e74a589e6d42?auto=format&fit=crop&w=600&q=80",
    note: "We sat on the edge of the dock as the sun set over the lake. I strummed the guitar, playing our song, while you leaned your head on my shoulder. The melody floated away on the cool lake breeze.",
    rotation: "-rotate-3",
  },
  {
    id: 8,
    title: "The Magical Aurora",
    date: "July 2025",
    location: "Northern Lights Spot",
    image: "https://images.unsplash.com/photo-1524334228333-0f6db392f8a1?auto=format&fit=crop&w=600&q=80",
    note: "Standing hand in hand, looking up as waves of emerald green and pink light danced across the dark sky. The universe was putting on its grandest show, reminding us of our own magic.",
    rotation: "rotate-2",
  },
];

export default function Memories() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  return (
    <section className="relative min-h-screen py-24 px-6 md:px-12 flex flex-col items-center justify-center bg-[#050508] overflow-hidden">
      {/* Abstract Glowing Backdrop */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center mb-16 max-w-2xl">
        <span className="text-xs md:text-sm tracking-[0.2em] text-pink-300 font-semibold uppercase mb-3 block">
          Our Chapter Book
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-gradient-rose font-medium mb-6">
          Moments Suspended In Time
        </h2>
        <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
          A small collection of polaroids mapping the steps of our journey—from the tropical shores of Chennai to the snow-covered paths of Winnipeg.
        </p>
      </div>

      {/* Polaroid Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10 max-w-6xl w-full">
        {memoriesList.map((memory) => (
          <motion.div
            key={memory.id}
            whileHover={{ scale: 1.05, y: -8, rotate: 0, zIndex: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={() => setSelectedMemory(memory)}
            className={`cursor-pointer bg-[#ffffff] p-4 pb-6 rounded shadow-xl ${memory.rotation} border border-slate-200 transition-shadow duration-300 hover:shadow-2xl flex flex-col w-full`}
          >
            {/* Image container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 rounded-sm mb-4">
              <img
                src={memory.image}
                alt={memory.title}
                className="object-cover w-full h-full grayscale-[15%] hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
            </div>

            {/* Polaroid handwritten caption */}
            <div className="flex flex-col text-left">
              <h3 className="font-serif text-[#1e1e2f] text-base font-medium tracking-tight mb-1 truncate">
                {memory.title}
              </h3>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 uppercase tracking-wider">
                <Calendar className="w-3 h-3" />
                <span>{memory.date}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detailed Memory Modal overlay */}
      <AnimatePresence>
        {selectedMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-3xl glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row text-left border border-white/10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white/80 hover:text-white transition-colors duration-200"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Photo */}
              <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto md:h-[450px] bg-black">
                <img
                  src={selectedMemory.image}
                  alt={selectedMemory.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Right Side: Note and details */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-[#0b0b13]">
                <div>
                  <span className="text-xs font-semibold text-pink-300 uppercase tracking-widest block mb-1">
                    {selectedMemory.date}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-4">
                    {selectedMemory.title}
                  </h3>
                  
                  {/* Location badge */}
                  <div className="flex items-center gap-1 text-xs text-slate-400 mb-6">
                    <MapPin className="w-3.5 h-3.5 text-pink-400" />
                    <span>{selectedMemory.location}</span>
                  </div>

                  {/* Note */}
                  <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed italic">
                    &ldquo;{selectedMemory.note}&rdquo;
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6 text-right">
                  <span className="font-serif text-xs text-pink-200 tracking-wider font-light">
                    Holding onto you, always.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
