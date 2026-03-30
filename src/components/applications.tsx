"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Shield, Anchor, Ship, Building, Factory, FlaskConical } from "lucide-react";

const apps = [
  { icon: Shield, label: "Coastal Security", sub: "Borders · Fishing · Intrusion", accent: "#06b6d4", bg: "from-cyan-950/80 to-black/50", border: "border-cyan-500/30" },
  { icon: Anchor, label: "Offshore Energy", sub: "Oil Rigs · Wind Farms", accent: "#3b82f6", bg: "from-blue-950/80 to-black/50", border: "border-blue-500/30" },
  { icon: Ship, label: "Ports & Logistics", sub: "Traffic · Harbor · AIS", accent: "#8b5cf6", bg: "from-violet-950/80 to-black/50", border: "border-violet-500/30" },
  { icon: Building, label: "Private Maritime", sub: "Islands · Resorts · Assets", accent: "#ec4899", bg: "from-pink-950/80 to-black/50", border: "border-pink-500/30" },
  { icon: Factory, label: "Industrial Zones", sub: "Shipyards · Construction", accent: "#f59e0b", bg: "from-amber-950/80 to-black/50", border: "border-amber-500/30" },
  { icon: FlaskConical, label: "Research & Climate", sub: "Data · Ecology · Monitoring", accent: "#10b981", bg: "from-emerald-950/80 to-black/50", border: "border-emerald-500/30" },
];

export const Applications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="applications" ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="mb-20 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-hud text-cyan-400">[ 05 — APPLICATIONS ]</span>
            <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
              One platform.<br /><span className="font-light text-white">Every ocean mission.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base font-semibold text-white lg:text-right">Defence, energy, commerce, research — AMSN adapts to any maritime environment.</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {apps.map((app, i) => (
            <motion.div key={app.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-7 backdrop-blur-md ${app.bg} ${app.border}`}>
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full blur-2xl opacity-40 transition-opacity duration-500 group-hover:opacity-70" style={{ background: app.accent }} />
              <app.icon className="mb-5 h-6 w-6 transition-transform duration-500 group-hover:scale-110" style={{ color: app.accent }} />
              <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{app.label}</h3>
              <p className="mt-1 text-sm font-semibold text-white">{app.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
