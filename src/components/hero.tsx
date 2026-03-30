"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Particle = { width: string; height: string; left: string; top: string; animation: string };

const Particles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    setParticles(Array.from({ length: 30 }).map(() => ({
      width: Math.random() * 3 + 1 + "px",
      height: Math.random() * 3 + 1 + "px",
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      animation: `particle-float ${15 + Math.random() * 20}s ease-in-out ${Math.random() * 10}s infinite`,
    })));
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <div key={i} className="absolute rounded-full bg-cyan-400/40" style={p} />
      ))}
    </div>
  );
};

const ScanLine = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04]">
    <div className="absolute left-0 right-0 h-px bg-cyan-400 animate-scan-line" />
  </div>
);

const HUDCorner = ({ position }: { position: string }) => {
  const corners: Record<string, string> = {
    "top-left": "top-6 left-6 border-t border-l",
    "top-right": "top-6 right-6 border-t border-r",
    "bottom-left": "bottom-6 left-6 border-b border-l",
    "bottom-right": "bottom-6 right-6 border-b border-r",
  };
  return <div className={`absolute h-8 w-8 border-cyan-500/30 ${corners[position]}`} />;
};

const headlineWords = ["The", "ocean", "doesn't", "sleep."];
const headlineWords2 = ["Neither", "do", "we."];

export const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (videoRef.current) videoRef.current.playbackRate = 0.75; }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden noise">
      <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover" src="/hero.mp4" autoPlay loop muted playsInline />
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/25 via-transparent to-gray-950/30" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <Particles />
      <ScanLine />
      <HUDCorner position="top-left" />
      <HUDCorner position="top-right" />
      <HUDCorner position="bottom-left" />
      <HUDCorner position="bottom-right" />

      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2, duration: 0.8 }}
        className="absolute top-16 left-8 hidden flex-col gap-1.5 lg:flex">
        <span className="font-mono-hud">SYS.STATUS: ONLINE</span>
        <span className="font-mono-hud opacity-60">MESH.NODES: 48 ACTIVE</span>
        <span className="font-mono-hud opacity-60">LAT: 12.9716° N</span>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute top-16 right-8 hidden flex-col items-end gap-1.5 lg:flex">
        <span className="font-mono-hud">THREAT.LEVEL: NOMINAL</span>
        <span className="font-mono-hud opacity-60">UPLINK: 99.7%</span>
        <span className="font-mono-hud opacity-60">PWR: SOLAR ████████░░</span>
      </motion.div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-10 inline-flex items-center gap-3 rounded-full glass px-6 py-2.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-white" style={{ fontFamily: "var(--font-display)" }}>
            Autonomous Maritime Sentinel Network
          </span>
        </motion.div>

        <h1 style={{ fontFamily: "var(--font-display)" }}>
          <span className="flex flex-wrap items-center justify-center gap-x-4 text-5xl font-light leading-[1.1] tracking-tight text-white md:text-7xl lg:text-[6rem]">
            {headlineWords.map((word, i) => (
              <motion.span key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}>
                {word}
              </motion.span>
            ))}
          </span>
          <span className="mt-3 flex flex-wrap items-center justify-center gap-x-4 text-5xl font-extrabold leading-[1.1] tracking-tight md:text-7xl lg:text-[6rem]">
            {headlineWords2.map((word, i) => (
              <motion.span key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 1.1 + i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-shimmer">
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-8 max-w-2xl text-lg font-medium leading-relaxed tracking-wide text-white md:text-xl">
          Persistent, autonomous ocean intelligence — deployed at scale, powered by the sun, connected by mesh.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a href="#product"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-cyan-500 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-gray-950 transition-all duration-500 hover:shadow-[0_0_50px_rgba(6,182,212,0.5)]"
            style={{ fontFamily: "var(--font-display)" }}>
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative">Explore the System</span>
            <ChevronDown className="relative h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
            style={{ fontFamily: "var(--font-display)" }}>
            Request a Demo
          </a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono-hud">SCROLL TO EXPLORE</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="h-4 w-4 text-cyan-400" />
        </motion.div>
      </motion.div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
    </section>
  );
};
