"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Sun, Cpu, Radio, Camera, Navigation, Radar } from "lucide-react";

const specs = [
  { icon: Sun, label: "Solar Powered", detail: "Indefinite autonomous operation", color: "from-amber-400 to-orange-500" },
  { icon: Camera, label: "AI Vision", detail: "Day/night intelligent detection", color: "from-cyan-400 to-blue-500" },
  { icon: Radio, label: "Mesh Network", detail: "Self-healing multi-hop comms", color: "from-violet-400 to-purple-500" },
  { icon: Cpu, label: "Edge AI", detail: "On-node anomaly processing", color: "from-emerald-400 to-green-500" },
  { icon: Navigation, label: "GPS Tracking", detail: "Real-time positioning", color: "from-blue-400 to-indigo-500" },
  { icon: Radar, label: "AIS Receiver", detail: "Vessel identification system", color: "from-rose-400 to-pink-500" },
];

export const ProductReveal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="product" ref={ref} className="relative py-28 px-6 bg-transparent overflow-hidden">
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-cyan-500/[0.07] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] translate-y-1/4 rounded-full bg-blue-600/[0.07] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center">
          <span className="font-mono-hud text-cyan-400 mb-4 inline-block">[ 01 — THE PRODUCT ]</span>
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            Intelligence at the edge
            <span className="block mt-2 font-light text-white">of every ocean.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <div className="absolute -inset-4 rounded-3xl bg-cyan-500/20 blur-[60px] opacity-60" />
          <div className="absolute -inset-8 rounded-3xl bg-blue-500/10 blur-[100px] opacity-40" />

          <div className="gradient-border relative overflow-hidden rounded-2xl bg-gray-900/30 backdrop-blur-sm">
            <Image src="/sentinel-node.jpg" alt="AMSN Sentinel Node" width={1920} height={1080} className="relative z-10 w-full object-cover" priority />
            <div className="absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-gray-950/40 to-transparent" />
          </div>

          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1 }}
            className="absolute -left-4 top-1/4 z-30 hidden rounded-lg glass px-4 py-2 lg:block">
            <span className="font-mono-hud text-cyan-400">RANGE: 50KM MESH</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 1.2 }}
            className="absolute -right-4 top-1/3 z-30 hidden rounded-lg glass px-4 py-2 lg:block">
            <span className="font-mono-hud text-emerald-400">STATUS: OPERATIONAL</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.4 }}
            className="absolute bottom-8 left-8 z-30 hidden rounded-lg glass px-4 py-2 lg:block">
            <span className="font-mono-hud text-amber-400">PWR: SOLAR AUTONOMOUS</span>
          </motion.div>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {specs.map((spec, i) => (
            <motion.div key={spec.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.8 + i * 0.08, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-5 backdrop-blur-md transition-all duration-500 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]"
            >
              <div className={`inline-flex rounded-xl bg-gradient-to-br ${spec.color} p-2.5 transition-transform duration-300 group-hover:scale-110`}>
                <spec.icon className="h-4 w-4 text-white" />
              </div>
              <p className="mt-3 text-sm font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{spec.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-white">{spec.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 1.5 }}
          className="mt-12 text-center">
          <div className="inline-flex items-baseline gap-3 rounded-full glass px-8 py-4">
            <span className="font-mono-hud text-cyan-400">UNIT.COST</span>
            <span className="text-3xl font-extrabold text-shimmer" style={{ fontFamily: "var(--font-display)" }}>~₹1 Lakh</span>
            <span className="text-sm font-bold text-white">per node</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
