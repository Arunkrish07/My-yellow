"use client";

import { useEffect, useRef, useState } from "react";
import { SceneConfig } from "@/data/scenes";

interface BackgroundVideoProps {
  currentScene: SceneConfig;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  rotation?: number;
  rotationSpeed?: number;
}

export default function BackgroundVideo({ currentScene }: BackgroundVideoProps) {
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeEffect, setActiveEffect] = useState<string>("none");

  // Sync video playing and playback adjustments
  useEffect(() => {
    if (videoRef1.current) {
      videoRef1.current.playbackRate = 0.95;
      videoRef1.current.play().catch(() => {});
    }
    if (videoRef2.current) {
      videoRef2.current.playbackRate = 0.95;
      videoRef2.current.play().catch(() => {});
    }
  }, []);

  // Update canvas particle effect when current scene overlay effect changes
  useEffect(() => {
    setActiveEffect(currentScene.overlayEffect || "none");
  }, [currentScene.overlayEffect]);

  // Particle System Implementation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const maxParticles = 60;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles based on current effect
    const createParticle = (init = false): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      const x = init ? Math.random() * w : Math.random() * w;
      const y = init ? Math.random() * h : -10;

      if (activeEffect === "snow") {
        return {
          x,
          y,
          size: Math.random() * 3 + 1,
          speedX: Math.random() * 1 - 0.5,
          speedY: Math.random() * 1.5 + 0.8,
          opacity: Math.random() * 0.5 + 0.3,
          color: "rgba(255, 255, 255, 0.8)",
        };
      } else if (activeEffect === "petals") {
        return {
          x,
          y,
          size: Math.random() * 6 + 4,
          speedX: Math.random() * 1.5 - 0.2,
          speedY: Math.random() * 1.2 + 0.6,
          opacity: Math.random() * 0.6 + 0.4,
          color: `rgba(${230 + Math.random() * 25}, ${90 + Math.random() * 50}, ${120 + Math.random() * 30}, 0.75)`,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: Math.random() * 0.02 - 0.01,
        };
      } else if (activeEffect === "clouds") {
        return {
          x: init ? Math.random() * w : -200,
          y: Math.random() * h * 0.5, // upper half of screen
          size: Math.random() * 150 + 100,
          speedX: Math.random() * 0.2 + 0.1,
          speedY: 0,
          opacity: Math.random() * 0.08 + 0.02,
          color: "rgba(255, 255, 255, 0.2)",
        };
      } else {
        // Fallback inactive particle
        return {
          x: -100,
          y: -100,
          size: 0,
          speedX: 0,
          speedY: 0,
          opacity: 0,
          color: "transparent",
        };
      }
    };

    // Pre-populate particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const drawAndUpdate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (activeEffect === "none") {
        animationId = requestAnimationFrame(drawAndUpdate);
        return;
      }

      particles.forEach((p, index) => {
        // Move particle
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.rotation !== undefined && p.rotationSpeed !== undefined) {
          p.rotation += p.rotationSpeed;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (activeEffect === "snow") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(255, 255, 255, 0.5)";
          ctx.fill();
        } else if (activeEffect === "petals") {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation || 0);
          ctx.beginPath();
          // Draw a simple rose petal shape
          ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else if (activeEffect === "clouds") {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        ctx.restore();

        // Recycle particles out of bounds
        const isOutOfBounds =
          p.y > canvas.height + 20 ||
          p.x > canvas.width + 250 ||
          p.x < -250 ||
          p.y < -50;

        if (isOutOfBounds) {
          particles[index] = createParticle(false);
        }
      });

      animationId = requestAnimationFrame(drawAndUpdate);
    };

    drawAndUpdate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [activeEffect]);

  // Construct CSS filters dynamically based on scene config
  const { hue, brightness, contrast, saturate, blur } = currentScene.videoFilter;
  const filterStyle = {
    filter: `hue-rotate(${hue}deg) brightness(${brightness}) contrast(${contrast}) saturate(${saturate}) blur(${blur}px)`,
    transition: "filter 1.2s cubic-bezier(0.25, 1, 0.5, 1)",
  };

  const isBedroomVideo = currentScene.videoUrl === "/videos/Inside_a_modern_bedroom_the_m.mp4";

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-black select-none pointer-events-none">
      {/* Background Video 1: Bedroom */}
      <video
        ref={videoRef1}
        src="/videos/Inside_a_modern_bedroom_the_m.mp4"
        style={{
          ...filterStyle,
          opacity: isBedroomVideo ? 1 : 0,
        }}
        className="absolute inset-0 w-full h-full object-cover scale-[1.03] transition-opacity duration-1000 ease-in-out"
        muted
        loop
        playsInline
      />

      {/* Background Video 2: Cinematic Journey */}
      <video
        ref={videoRef2}
        src="/videos/Create_an_ultra_realistic_cine.mp4"
        style={{
          ...filterStyle,
          opacity: isBedroomVideo ? 0 : 1,
        }}
        className="absolute inset-0 w-full h-full object-cover scale-[1.03] transition-opacity duration-1000 ease-in-out"
        muted
        loop
        playsInline
      />

      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-[#030305]/60 z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#030305_95%)] z-[1] pointer-events-none opacity-85" />

      {/* Dynamic Overlay Glowing Gradients */}
      {currentScene.overlayEffect === "warm-glow" && (
        <div className="absolute inset-0 bg-radial-gradient from-yellow-500/10 via-transparent to-transparent z-[2] mix-blend-screen opacity-70 pointer-events-none animate-pulse-slow" />
      )}
      {currentScene.overlayEffect === "sunset" && (
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-rose-500/10 to-indigo-500/10 z-[2] mix-blend-screen opacity-80 pointer-events-none" />
      )}
      {currentScene.overlayEffect === "aurora" && (
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 via-transparent to-emerald-900/10 z-[2] mix-blend-screen opacity-90 pointer-events-none">
          <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.15),transparent_60%)] animate-pulse-slow" />
        </div>
      )}

      {/* Interactive Overlay Effects Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
      />
    </div>
  );
}
