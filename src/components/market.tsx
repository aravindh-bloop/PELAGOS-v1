"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const tiers = [
  { label: "Total Addressable Market", value: "₹6,000 Cr", sub: "~60,000 nodes globally · Hardware + recurring services", tier: "TAM", color: "from-cyan-400 to-blue-400", delay: 0.2 },
  { label: "India Serviceable Market", value: "₹120 Cr", sub: "~1,200 nodes · ₹20 Cr annual recurring", tier: "SAM", color: "from-blue-400 to-violet-400", delay: 0.35 },
  { label: "Initial Target Deployment", value: "₹1 Cr", sub: "50–100 nodes · Pilot to proof-of-concept", tier: "SOM", color: "from-violet-400 to-purple-500", delay: 0.5 },
];

export const Market = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="market" ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-20">
          <span className="font-mono-hud text-cyan-400">[ 06 — MARKET ]</span>
          <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            The numbers<br /><span className="font-light text-white">don&apos;t lie.</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {tiers.map((item) => (
            <motion.div key={item.tier}
              initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: item.delay, duration: 0.6 }}
              className="group flex flex-col gap-4 border-t border-white/15 py-10 transition-all duration-500 hover:border-white/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-8">
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="w-14 font-mono-hud text-cyan-400 font-bold shrink-0">{item.tier}</motion.span>
                <div>
                  <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{item.label}</p>
                  <p className="mt-1 text-xs font-semibold text-white">{item.sub}</p>
                </div>
              </div>
              <motion.div
                initial={{ scale: 0.9 }} animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: item.delay + 0.2, type: "spring" }}
                className={`bg-gradient-to-r bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl ${item.color}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {item.value}
              </motion.div>
            </motion.div>
          ))}
          <div className="border-t border-white/15" />
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }}
          className="mt-14 flex flex-wrap items-center gap-3">
          <span className="font-mono-hud text-white mr-4">REVENUE STREAMS</span>
          {["Hardware Sales", "Subscription SaaS", "Deployment Contracts"].map((r, i) => (
            <motion.span key={r}
              whileHover={{ scale: 1.05 }}
              className="rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-cyan-500/50"
              style={{ fontFamily: "var(--font-display)" }}>
              {String(i + 1).padStart(2, "0")} · {r}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
