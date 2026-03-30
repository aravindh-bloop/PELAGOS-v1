"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight, Send } from "lucide-react";

const MagneticButton = ({ children, className, href }: { children: React.ReactNode; className: string; href: string }) => {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    setPos({ x: (e.clientX - rect.left - rect.width / 2) * 0.3, y: (e.clientY - rect.top - rect.height / 2) * 0.3 });
  };
  return (
    <a ref={btnRef} href={href} onMouseMove={handleMouseMove} onMouseLeave={() => setPos({ x: 0, y: 0 })}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: "transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
      className={className}>{children}</a>
  );
};

export const CTAFooter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <section id="contact" ref={ref} className="relative py-32 px-6 overflow-hidden bg-transparent">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[80px]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
            <span className="font-mono-hud text-cyan-400 mb-6 inline-block">[ READY TO DEPLOY ]</span>
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
              Ready to see the ocean<br />
              <span className="font-light text-white">like never before?</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-base font-semibold leading-relaxed text-white">
              Whether you&apos;re securing coastlines, monitoring offshore assets, or building the future of autonomous maritime systems — AMSN is your infrastructure.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
            <MagneticButton href="mailto:contact@pelagos.io"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-cyan-500 px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] text-gray-950 transition-all duration-500 hover:shadow-[0_0_60px_rgba(6,182,212,0.5)]">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 opacity-0 transition-all duration-500 group-hover:opacity-100" />
              <span className="relative" style={{ fontFamily: "var(--font-display)" }}>Request a Demo</span>
              <Send className="relative h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton href="mailto:invest@pelagos.io"
              className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/30 px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
              <span style={{ fontFamily: "var(--font-display)" }}>Investor Deck</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {[
              { value: "₹6,000Cr", label: "Total Addressable Market" },
              { value: "~₹1L", label: "Per Node Cost" },
              { value: "24/7", label: "Persistent Coverage" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-extrabold text-shimmer" style={{ fontFamily: "var(--font-display)" }}>{stat.value}</p>
                <p className="mt-1 text-xs font-bold text-white">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <footer className="relative border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
              <svg className="h-3.5 w-3.5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-[0.15em] text-white" style={{ fontFamily: "var(--font-display)" }}>PELAGOS</span>
          </div>
          <p className="text-xs font-semibold text-white" style={{ fontFamily: "var(--font-mono)" }}>&copy; {new Date().getFullYear()} Kiwion Innovations. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Contact"].map((link) => (
              <a key={link} href="#" className="text-xs font-bold text-white transition-colors hover:text-cyan-400" style={{ fontFamily: "var(--font-display)" }}>{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};
