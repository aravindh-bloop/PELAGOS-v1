"use client";

import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";

const AnimatedCounter = ({ value, suffix = "", prefix = "", inView }: {
  value: number; suffix?: string; prefix?: string; inView: boolean;
}) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const timer = setInterval(() => {
      start += value / (2000 / 16);
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);
  return <span className="tabular-nums">{prefix}{count}{suffix}</span>;
};

const stats = [
  { value: 72, suffix: "%", label: "of ocean zones have zero persistent monitoring coverage" },
  { value: 80, suffix: "%", label: "of maritime threats go undetected until physical patrol" },
  { value: 6,  suffix: "h", label: "average response time to a detected maritime incident" },
  { value: 2,  prefix: "₹", suffix: "Cr", label: "burned daily on patrol operations that only cover 3% of territory" },
];

export const Problem = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 px-6 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-20">
          <span className="font-mono-hud text-red-400">[ 02 — THE PROBLEM ]</span>
          <h2 className="mt-5 text-5xl font-bold tracking-tight text-white md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
            The ocean is vast.<br />
            <span className="font-light text-white">Our watch is not.</span>
          </h2>
        </motion.div>

        <div className="space-y-0">
          {stats.map((stat, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.6 }}
              className="group flex items-baseline gap-8 border-t border-white/15 py-8 transition-all duration-500 hover:border-red-400/50"
            >
              <motion.div
                initial={{ scale: 0.8 }} animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.5, type: "spring" }}
                className="w-48 shrink-0 text-5xl font-extrabold tracking-tighter text-white/30 transition-colors duration-500 group-hover:text-red-400 md:text-7xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix || ""} inView={isInView} />
              </motion.div>
              <div className="h-2 w-2 shrink-0 rounded-full bg-white/30 transition-colors duration-500 group-hover:bg-red-400" />
              <p className="text-base font-semibold leading-relaxed text-white md:text-lg">{stat.label}</p>
            </motion.div>
          ))}
          <div className="border-t border-white/15" />
        </div>
      </div>
    </section>
  );
};
