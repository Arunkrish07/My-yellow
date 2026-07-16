export interface SceneConfig {
  id: number;
  location: string;
  subtitle: string;
  heading: string;
  description: string;
  videoUrl: string;
  videoFilter: {
    hue: number;         // Hue rotation in degrees
    brightness: number;  // Brightness multiplier
    contrast: number;    // Contrast multiplier
    saturate: number;    // Saturation multiplier
    blur: number;        // Blur in pixels
  };
  overlayEffect?: "warm-glow" | "nostalgia" | "airport-lights" | "clouds" | "snow" | "petals" | "sunset" | "aurora" | "fireworks" | "none";
}

export const scenes: SceneConfig[] = [
  {
    id: 1,
    location: "Chennai, India",
    subtitle: "The Decision",
    heading: "A Leap of Faith",
    description: "Looking out into the horizon, realizing that the path to a shared future would require stepping into the unknown. A quiet resolution was made: to chase a dream across oceans.",
    videoUrl: "/videos/Inside_a_modern_bedroom_the_m.mp4",
    videoFilter: { hue: 20, brightness: 0.8, contrast: 1.15, saturate: 1.0, blur: 0 },
    overlayEffect: "nostalgia"
  },
  {
    id: 2,
    location: "Chennai, India",
    subtitle: "Packing & Leaving",
    heading: "Folding Memories in a Suitcase",
    description: "Every packed item carried a memory. Saying goodbye to the warmth of home, the familiar voices, and the comfort of the known, knowing that the greatest adventure lay ahead.",
    videoUrl: "/videos/Inside_a_modern_bedroom_the_m.mp4",
    videoFilter: { hue: 350, brightness: 0.7, contrast: 1.0, saturate: 0.8, blur: 1 },
    overlayEffect: "nostalgia"
  },
  {
    id: 3,
    location: "Chennai International Airport",
    subtitle: "The Departure",
    heading: "Between Two Worlds",
    description: "Standing in the glowing corridors of the airport. The ticketing gate, the quiet rustle of passports, and the electric feeling of a journey that would redefine everything.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 210, brightness: 0.75, contrast: 1.2, saturate: 1.1, blur: 0 },
    overlayEffect: "airport-lights"
  },
  {
    id: 4,
    location: "35,000 Feet High",
    subtitle: "The Flight",
    heading: "Crossing Oceans & Hues",
    description: "Suspended in the quiet of the night sky, flying over continents. As the warmth of Chennai receded, the heart flew forward, eager to greet the frosty beauty of a new land.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 240, brightness: 0.6, contrast: 1.1, saturate: 0.9, blur: 2 },
    overlayEffect: "clouds"
  },
  {
    id: 5,
    location: "Winnipeg, Canada",
    subtitle: "The Arrival",
    heading: "A Canvas of Snow",
    description: "Stepping off the plane into the crisp, frosty air of Winnipeg. A silent world of clean snow, vast blue skies, and the thrilling start of a cold yet beautiful northern chapter.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 190, brightness: 0.9, contrast: 1.2, saturate: 0.85, blur: 0 },
    overlayEffect: "snow"
  },
  {
    id: 6,
    location: "Winnipeg, Canada",
    subtitle: "The Flower Shop",
    heading: "Color in the Frost",
    description: "Choosing the most vibrant roses. A splash of warm red and pink against the white winter chill—a symbol of a love that blooms even in the coldest climates.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 320, brightness: 0.85, contrast: 1.1, saturate: 1.4, blur: 0 },
    overlayEffect: "petals"
  },
  {
    id: 7,
    location: "Lake Winnipeg",
    subtitle: "Guitar by the Lake",
    heading: "Chords Under the Sunset",
    description: "Strumming sweet melodies by the frozen water. As the sun sets, casting golden and violet rays over the lake, the music carries the soft, unspoken promises of the heart.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 280, brightness: 0.8, contrast: 1.15, saturate: 1.2, blur: 0 },
    overlayEffect: "sunset"
  },
  {
    id: 8,
    location: "Winnipeg, Canada",
    subtitle: "Walking with Bouquet",
    heading: "Step by Step, Closer to You",
    description: "Walking down the snow-kissed path, bouquet in hand, footprints marking the trail. The anticipation builds with every heartbeat, drawing closer to the magical destination.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 200, brightness: 0.85, contrast: 1.1, saturate: 1.0, blur: 0 },
    overlayEffect: "snow"
  },
  {
    id: 9,
    location: "The Aurora Spot",
    subtitle: "The Proposal",
    heading: "Under the Dancing Lights",
    description: "The stars align as the northern lights begin their emerald dance across the Winnipeg sky. The moment has come to ask the most important question of our lives.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 140, brightness: 0.8, contrast: 1.3, saturate: 1.35, blur: 0 },
    overlayEffect: "aurora"
  },
  {
    id: 10,
    location: "Forever & Always",
    subtitle: "The Celebration",
    heading: "A Lifetime of Light",
    description: "Lanterns ascend into the night sky, and fireworks paint the dark blue heavens. The start of our forever—two journeys united into one beautiful destiny.",
    videoUrl: "/videos/Create_an_ultra_realistic_cine.mp4",
    videoFilter: { hue: 80, brightness: 0.9, contrast: 1.2, saturate: 1.2, blur: 0 },
    overlayEffect: "fireworks"
  }
];
