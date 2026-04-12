"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import TypingEffect from "./TypingEffect";

export default function Hero() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, -48]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.35]);

  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const panelRotate = useTransform(scrollYProgress, [0, 1], [0, -1.2]);

  const zero = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <>
      <motion.img
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute z-30 w-20 top-30 opacity-20 left-40"
        src="Node.js.png"
        alt="Node.js Icon"
      />
      <motion.img
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bg-white rounded-full z-30 w-20 top-20 opacity-20 right-20"
        src="Next.js.png"
        alt="next js Icon"
      />
      <motion.img
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute z-30 w-20 bottom-50 opacity-20 left-30"
        src="React.png"
        alt="React Icon"
      />
      <motion.img
        animate={{ y: [0, -18, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute z-30 w-20 bottom-50 opacity-20 right-60"
        src="Tailwind CSS.png"
        alt="Tailwind CSS Icon"
      />
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(167,139,250,0.7), rgba(34,211,238,0.5), transparent)",
        }}
      />
      <section
        ref={sectionRef}
        id="home"
        className="relative min-h-[min(100dvh,920px)] flex items-center overflow-hidden bg-[#07080f] px-6 pt-24 pb-16"
      >
        {/* Parallax orbs */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-[12%] top-[8%] h-[min(52vw,420px)] w-[min(52vw,420px)] rounded-full bg-violet-600/25 blur-[100px]"
          style={{ y: reduceMotion ? zero : orbY1 }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-[8%] top-[28%] h-[min(45vw,360px)] w-[min(45vw,360px)] rounded-full bg-cyan-400/20 blur-[90px]"
          style={{ y: reduceMotion ? zero : orbY2 }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            y: reduceMotion ? zero : gridY,
            opacity: gridOpacity,
            backgroundImage:
              "linear-gradient(rgba(126,184,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 78% 72% at 50% 42%, black 15%, transparent 72%)",
          }}
        />

        <motion.div
          className="relative z-10 mx-auto w-full max-w-5xl"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.04,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="font-['JetBrains_Mono'] text-[clamp(2.25rem,6vw,3.85rem)] font-bold leading-[1.06] tracking-tight text-[#e8ecff]"
              >
                <div className="flex md:text-8xl items-center text-center text-6xl">
                  <h1>{"<"}</h1>{" "}
                  <div className="gradient-text">Bhumit Singh</div>
                  <h1>{" />"}</h1>
                </div>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="mt-8 max-w-xl font-['JetBrains_Mono'] text-sm leading-relaxed text-[#c8d4f8]/85"
              >
                I'm a full-stack developer who also builds AI systems — which
                means I can take your idea and run with it, all the way from
                design to deployment, without needing a whole team behind me.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="mt-8"
              >
                <TypingEffect />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.24,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="mt-10 flex flex-wrap gap-3"
              >
                <a href="#projects" className="interactive-surface">
                  <span className="inline-flex items-center gap-2 rounded-md border border-violet-400/45 bg-gradient-to-r from-violet-600/35 to-fuchsia-600/25 px-6 py-3 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-white shadow-[0_8px_32px_rgba(124,58,237,0.25)] hover:border-violet-300/60 hover:shadow-[0_12px_40px_rgba(124,58,237,0.35)]">
                    View work
                    <span aria-hidden>↓</span>
                  </span>
                </a>
                <a href="#contact" className="interactive-surface">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/18 bg-[#1a1f38]/90 px-6 py-3 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-[#e8ecff]/80 hover:border-cyan-400/40 hover:text-[#e8ecff]">
                    Contact
                    <span aria-hidden>→</span>
                  </span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="lg:col-span-5"
              style={
                reduceMotion ? undefined : { y: panelY, rotate: panelRotate }
              }
            >
              <div className="panel-surface interactive-surface rounded-xl p-5 backdrop-blur-md">
                <div className="mb-4 flex items-center gap-2 border-b border-[#6b7a9d]/35 pb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff8cc8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffd88a]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b8ff7a]" />
                  <span className="ml-auto font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest text-[#8b9dc4]">
                    hero.ts
                  </span>
                </div>
                <pre className="font-['JetBrains_Mono'] text-[11px] leading-[1.85] text-[#e8ecff]/95">
                  <code>
                    <span className="syn-kw text-pink-500">import</span>
                    <span className="syn-punct "> {"{"}</span>
                    <span className="syn-var text-sky-500"> build</span>
                    <span className="syn-punct">, </span>
                    <span className="syn-var text-sky-500">ship</span>
                    <span className="syn-punct"> {"}"} </span>
                    <span className="syn-kw text-pink-500">from</span>
                    <span className="syn-str text-yellow-500"> &apos;./stack&apos;</span>
                    <span className="syn-punct">;</span>
                    {"\n"}
                    <span className="syn-cmt text-zinc-300">
                      {"// focus: System Design · Agentic AI "}
                    </span>
                    {"\n"}
                    <span className="syn-kw text-yellow-500">const</span>
                    <span className="syn-var text-sky-500"> developer</span>
                    <span className="syn-op">: </span>
                    <span className="syn-type text-sky-500">Developer</span>
                    <span className="syn-op"> = {"{"}</span>
                    {"\n"}
                    {"  "}
                    <span className="syn-var text-sky-400">role</span>
                    <span className="syn-op">: </span>
                    <span className="syn-str text-yellow-500">&apos;full-stack + AI&apos;</span>
                    <span className="syn-punct">,</span>
                    {"\n"}
                    {"  "}
                    <span className="syn-var text-sky-400">location</span>
                    <span className="syn-op">: </span>
                    <span className="syn-str text-yellow-500">&apos;Indore, IN&apos;</span>
                    <span className="syn-punct">,</span>
                    {"\n"}
                    {"  "}
                    <span className="syn-var text-sky-400">openTo</span>
                    <span className="syn-op">: </span>
                    <span className="syn-str text-yellow-500">  
                      &apos;roles & collaborations&apos;
                    </span>
                    <span className="syn-punct">,</span>
                    {"\n"}
                    <span className="syn-op">{"}"}</span>
                    <span className="syn-punct">;</span>
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div
          className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 scroll-hint-animate"
          aria-hidden
        >
          <span className="font-['JetBrains_Mono'] text-[8px] uppercase tracking-[0.28em] text-[#8b9dc4]">
            scroll
          </span>
          <div
            className="h-6 w-px"
            style={{
              background:
                "linear-gradient(to bottom, rgba(167,139,250,0.75), rgba(34,211,238,0.35), transparent)",
            }}
          />
        </div>
      </section>
    </>
  );
}
