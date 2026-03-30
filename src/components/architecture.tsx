"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const layers = [
  { num: "01", title: "Sense", color: "text-cyan-400", description: "Day/night AI cameras, AIS receivers, and GPS — the node sees everything within range. Vessel signatures, anomalies, environmental shifts.", specs: ["360° AI Camera", "AIS Vessel ID", "GPS + IMU", "Thermal Imaging"] },
  { num: "02", title: "Process", color: "text-blue-400", description: "Embedded edge AI classifies in milliseconds. No cloud round-trip. The node decides — transmit, alert, or continue watching.", specs: ["Edge ML Inference", "Threat Classification", "Anomaly Detection", "Event Filtering"] },
  { num: "03", title: "Connect", color: "text-violet-400", description: "Nodes form a self-organizing mesh. Lose one node — the network reroutes in seconds. Range extends as the network grows.", specs: ["Multi-hop Mesh RF", "Self-healing Routing", "50km+ Range", "Satellite Fallback"] },
  { num: "04", title: "Respond", color: "text-emerald-400", description: "Verified intelligence — not raw data — arrives at command in real time. Coordinates, vessel ID, threat level, sensor snapshot.", specs: ["Real-time Alerts", "Geo-tagged Evidence", "API Integration", "Dashboard Access"] },
];

export const Architecture = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="technology" ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-hud text-cyan-400">[ 03 — TECHNOLOGY ]</span>
            <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
              How it<br /><span className="font-light text-white">actually works.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base font-semibold text-white lg:text-right">Four autonomous layers. No human in the loop. No cloud dependency.</p>
        </motion.div>

        <div className="relative">
          <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ delay: 0.5, duration: 1.4 }}
            style={{ originX: 0 }} className="absolute top-[2.5rem] left-0 right-0 hidden h-px bg-gradient-to-r from-cyan-500/60 via-violet-500/40 to-emerald-500/40 lg:block" />

          <div className="grid gap-0 lg:grid-cols-4">
            {layers.map((layer, i) => (
              <motion.div key={layer.num}
                initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
                className="group relative border-r border-white/10 bg-black/30 px-8 pt-16 pb-10 last:border-r-0 backdrop-blur-sm">
                <div className="absolute top-[2.5rem] left-8 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-gray-950">
                  <div className={`h-2 w-2 rounded-full ${layer.color.replace("text-", "bg-")} transition-opacity group-hover:opacity-100`} />
                </div>
                <div className="mb-3 font-mono-hud text-white">{layer.num}</div>
                <h3 className={`text-3xl font-bold ${layer.color} mb-4`} style={{ fontFamily: "var(--font-display)" }}>{layer.title}</h3>
                <p className="mb-8 text-sm font-medium leading-relaxed text-white">{layer.description}</p>
                <div className="flex flex-wrap gap-2">
                  {layer.specs.map((s) => (
                    <motion.span key={s}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-semibold text-white transition-all group-hover:border-cyan-500/40">
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
