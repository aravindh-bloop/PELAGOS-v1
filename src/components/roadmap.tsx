"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

const phases = [
  { num: "01", title: "Validation", tag: "NOW", active: true, items: ["Research institute pilot", "Prototype at sea", "Core IP registration", "Initial fundraise"], color: "text-cyan-400", tagColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40", dotColor: "bg-cyan-400" },
  { num: "02", title: "Early Adoption", tag: "NEXT", active: false, items: ["Port authority contracts", "Offshore operator pilots", "Subscription platform", "Series A"], color: "text-blue-400", tagColor: "bg-white/10 text-white border-white/25", dotColor: "bg-blue-400" },
  { num: "03", title: "National Scale", tag: "FUTURE", active: false, items: ["Government integration", "National fleet deployment", "International expansion", "Autonomous ecosystem"], color: "text-violet-400", tagColor: "bg-white/10 text-white border-white/25", dotColor: "bg-violet-400" },
];

export const Roadmap = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-20">
          <span className="font-mono-hud text-cyan-400">[ 07 — ROADMAP ]</span>
          <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            From prototype<br /><span className="font-light text-white">to the open ocean.</span>
          </h2>
        </motion.div>

        <div className="grid gap-0 border-t border-white/15 lg:grid-cols-3">
          {phases.map((phase, i) => (
            <motion.div key={phase.num}
              initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
              className={`relative bg-black/25 px-6 py-12 backdrop-blur-sm lg:px-10 ${i > 0 ? "border-t border-white/15 lg:border-t-0 lg:border-l" : ""}`}>
              {phase.active && <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-cyan-500 to-transparent" />}

              <div className="flex items-start justify-between mb-6">
                <span className="font-mono-hud text-white">{phase.num}</span>
                <span className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.2em] ${phase.tagColor}`} style={{ fontFamily: "var(--font-display)" }}>{phase.tag}</span>
              </div>

              <h3 className={`text-3xl font-bold mb-6 ${phase.color}`} style={{ fontFamily: "var(--font-display)" }}>{phase.title}</h3>

              <ul className="space-y-3.5">
                {phase.items.map((item, j) => (
                  <motion.li key={item}
                    initial={{ opacity: 0, x: -15 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.12 + j * 0.06 }}
                    className="flex items-center gap-3 text-sm font-semibold text-white">
                    <div className={`h-1.5 w-1.5 shrink-0 rounded-full ${phase.dotColor}`} />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
