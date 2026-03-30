"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const rows = [
  { cap: "Persistence",       bad: "Hours per day",   good: "24 / 7 continuous" },
  { cap: "Cost per km²",      bad: "₹40,000 / day",   good: "₹80 / day" },
  { cap: "Scalability",       bad: "Linear cost",     good: "Network effect" },
  { cap: "Coverage",          bad: "Fragmented",      good: "Distributed mesh" },
  { cap: "Response time",     bad: "4 – 8 hours",     good: "< 30 seconds" },
  { cap: "Human dependency",  bad: "High",            good: "Fully autonomous" },
  { cap: "Remote zones",      bad: "Unreachable",     good: "Native deployment" },
];

export const Capabilities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-20">
          <span className="font-mono-hud text-cyan-400">[ 04 — EDGE ]</span>
          <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            Not better.<br /><span className="font-light text-white">Categorically different.</span>
          </h2>
        </motion.div>

        <div className="grid gap-0 rounded-2xl bg-black/35 px-8 py-2 backdrop-blur-md lg:grid-cols-[1fr_1fr_1fr]">
          <div className="pt-6 pb-4 font-mono-hud text-white">CAPABILITY</div>
          <div className="pt-6 pb-4 font-mono-hud text-red-400">TRADITIONAL</div>
          <div className="pt-6 pb-4 font-mono-hud text-cyan-400">AMSN</div>

          {rows.map((row, i) => (
            <motion.div key={row.cap} className="contents"
              initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }}>
              <div className="border-t border-white/15 py-5 text-sm font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{row.cap}</div>
              <div className="border-t border-white/15 py-5 text-sm font-semibold text-red-400 line-through decoration-red-600/60">{row.bad}</div>
              <div className="border-t border-white/15 py-5 text-sm font-bold text-cyan-300" style={{ fontFamily: "var(--font-display)" }}>{row.good}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
