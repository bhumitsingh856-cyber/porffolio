"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useSectionParallax } from "@/hooks/useSectionParallax";
import { ScrollReveal } from "./ScrollReveal";

const pills = [
  { label: "React / Next.js", color: "border-[#3b82f6]/30 text-[#3b82f6] bg-[#3b82f6]/5" },
  { label: "LangChain", color: "border-[#00ff41]/30 text-[#00ff41] bg-[#00ff41]/5" },
  { label: "RAG Pipelines", color: "border-[#a78bfa]/30 text-[#a78bfa] bg-[#a78bfa]/5" },
  { label: "Node.js", color: "border-[#06b6d4]/30 text-[#06b6d4] bg-[#06b6d4]/5" },
  { label: "Vector DBs", color: "border-[#8b5cf6]/30 text-[#8b5cf6] bg-[#8b5cf6]/5" },
  { label: "Gen AI", color: "border-[#ec4899]/30 text-[#ec4899] bg-[#ec4899]/5" },
];

const cards = [
  {
    icon: "⚡",
    title: "innovation.execute()",
    body: "Building next-gen applications with latest AI technologies",
    accent: "text-[#3b82f6]",
    bar: "#3b82f6",
  },
  {
    icon: "🔗",
    title: "stack.fullCoverage()",
    body: "End-to-end solutions from frontend to backend and AI integration",
    accent: "text-[#a78bfa]",
    bar: "#a78bfa",
  },
  {
    icon: "🧠",
    title: "problem.solve()",
    body: "Turning complex challenges into elegant, scalable solutions",
    accent: "text-[#ec4899]",
    bar: "#ec4899",
  },
];

const stats = [
  { value: "3+",   label: "Major Projects", color: "text-[#3b82f6]" },
  { value: "15+",  label: "Tech Skills",    color: "text-[#8b5cf6]" },
  { value: "100%", label: "Committed",      color: "text-[#ec4899]" },
];

export default function About() {
  const sectionRef = useRef(null);
  const { ySlow, yFast, yMicro } = useSectionParallax(sectionRef, { amplitude: 30 });

  return (
    <>
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.65), rgba(34,211,238,0.45), transparent)",
        }}
      />
      <section ref={sectionRef} id="about" className="relative overflow-hidden bg-[#07080f] px-6 py-32">
        <motion.div
          aria-hidden
          style={{ y: ySlow }}
          className="pointer-events-none absolute left-[-8%] top-[10%] h-[min(480px,55vw)] w-[min(480px,55vw)] rounded-full bg-violet-500/18 blur-[80px]"
        />
        <motion.div
          aria-hidden
          style={{ y: yFast }}
          className="pointer-events-none absolute bottom-[6%] right-[-5%] h-[400px] w-[400px] rounded-full bg-cyan-400/14 blur-[76px]"
        />
        <motion.div
          aria-hidden
          style={{ y: yMicro }}
          className="pointer-events-none absolute left-[30%] top-[48%] h-[200px] w-[280px] rounded-full bg-fuchsia-500/10 blur-[68px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl">

          {/* Header */}
          <ScrollReveal animation="fade-up" offset={["start 90%", "center 80%"]} className="mb-16">
            <p className="mb-3 font-['JetBrains_Mono'] text-[11px] text-slate-500">
              <span className="syn-kw">function</span> <span className="syn-fn">getAboutMe</span>
              <span className="syn-punct">() {"{"}</span>
            </p>

            <h2 className="font-['JetBrains_Mono'] text-[clamp(52px,10vw,92px)] leading-[0.9] tracking-tight text-[#e8ecff]">
              <span className="syn-kw">const</span> <span className="gradient-text">Me</span>
            </h2>
            <div
              className="mt-5 h-px w-36 rounded-full"
              style={{
                background: "linear-gradient(90deg, #b8ff7a, #a78bfa, #5cf0ff, transparent)",
              }}
            />
          </ScrollReveal>

          {/* Body */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

            {/* Left — text */}
            <ScrollReveal animation="fade-up" offset={["start 95%", "center 80%"]} className="flex flex-col gap-5">
              <p className="font-['JetBrains_Mono'] text-[14px] leading-[1.85] text-slate-300/95">
                <span className="text-[#00ff41]/60">{"// "}</span>
                HI I'M{" "}
                <span className="font-bold text-[#ec4899]">BHUMIT SINGH</span>
                , A PASSIONATE AI FULL STACK DEVELOPER WITH A DEEP INTEREST IN BUILDING INTELLIGENT,
                MULTIMODAL SYSTEMS THAT SOLVE REAL-WORLD PROBLEMS.
              </p>
              <p className="font-['JetBrains_Mono'] text-[14px] leading-[1.85] text-slate-300/95">
                <span className="text-[#00ff41]/60">{"// "}</span>
                Expertise spans the entire stack — React & Next.js frontends to Node.js backends —
                with a specialisation in integrating{" "}
                <span className="font-bold text-[#00ff41]">cutting-edge AI technologies</span>{" "}
                into production applications.
              </p>
              <p className="font-['JetBrains_Mono'] text-[14px] leading-[1.85] text-slate-300/95">
                <span className="text-[#00ff41]/60">{"// "}</span>
                Based in{" "}
                <span className="font-bold text-[#ec4899]">INDORE, India</span>
                {" "}— always exploring new frontiers, turning{" "}
                <span className="text-[#00ff41]">ambitious ideas</span> into scalable solutions.
              </p>

              {/* Pills */}
              <div className="mt-2 flex flex-wrap gap-2">
                {pills.map((p, i) => (
                  <ScrollReveal
                    key={p.label}
                    animation="scale-up"
                    offset={["start 98%", "center 85%"]}
                    delayOffset={i * 0.05}
                    className={`interactive-surface lift-hover cursor-default rounded-[2px] border px-3 py-1 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.1em] ${p.color}`}
                  >
                    {p.label}
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>

            {/* Right — cards */}
            <div className="flex flex-col gap-3">
              {cards.map((c, i) => (
                <ScrollReveal
                  key={c.title}
                  animation="fade-up"
                  offset={["start 95%", "center 85%"]}
                  delayOffset={i * 0.08}
                  className="interactive-surface lift-hover card-surface relative rounded-xl border-l-[3px] p-5"
                  style={{ borderLeftColor: c.bar }}
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 shrink-0 text-xl leading-none">{c.icon}</span>
                    <div>
                      <h3 className={`mb-1 font-['JetBrains_Mono'] text-[14px] font-bold tracking-[0.02em] ${c.accent}`}>
                        {c.title}
                      </h3>
                      <p className="font-['JetBrains_Mono'] text-[12px] leading-[1.7] text-slate-400/95">{c.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <ScrollReveal
            animation="fade-up"
            offset={["start 95%", "center 85%"]}
            className="mt-14 grid grid-cols-3 overflow-hidden rounded-lg border border-slate-500/20 bg-[#0d0f16]/50"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`interactive-surface bg-[#141822] py-7 text-center transition-colors duration-200 hover:bg-[#1a2030] ${i < 2 ? "border-r border-slate-500/15" : ""}`}
              >
                <div className={`font-['JetBrains_Mono'] text-[clamp(32px,5vw,44px)] leading-none tracking-[-0.03em] font-bold ${s.color}`}>
                  {s.value}
                </div>
                <p className="mt-2.5 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.15em] text-slate-500">
                  {s.label}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>

      </section>
    </>
  );
}