"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science (AI & ML)",
    school: "IPS Academy, Indore",
    period: "2024 – 2028",
    grade: "CGPA: 8.8",
    status: "Current",
    accentColor: "#8b5cf6",
    accentText: "text-[#8b5cf6]",
    accentBorder: "border-[#8b5cf6]/25",
    accentBg: "bg-[#8b5cf6]/[0.05]",
  },
  {
    degree: "12th Grade (CBSE)",
    school: "Kendriya Vidyalaya AFS Amla",
    period: "2023 – 2024",
    grade: "82.5%",
    status: "Completed",
    accentColor: "#3b82f6",
    accentText: "text-[#3b82f6]",
    accentBorder: "border-[#3b82f6]/25",
    accentBg: "bg-[#3b82f6]/[0.05]",
  },
  {
    degree: "10th Grade (CBSE)",
    school: "Kendriya Vidyalaya AFS Amla",
    period: "2021 – 2022",
    grade: "75%",
    status: "Completed",
    accentColor: "#06b6d4",
    accentText: "text-[#06b6d4]",
    accentBorder: "border-[#06b6d4]/25",
    accentBg: "bg-[#06b6d4]/[0.05]",
  },
];

export default function Education() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [-32, 32]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} id="education" className="section-lower relative overflow-hidden px-6 py-28">

      <motion.div
        aria-hidden
        style={{ y: reduceMotion ? 0 : blob1Y }}
        className="pointer-events-none absolute right-[-5%] top-[16%] h-[400px] w-[400px] rounded-full bg-violet-500/22 blur-[76px]"
      />
      <motion.div
        aria-hidden
        style={{ y: reduceMotion ? 0 : blob2Y }}
        className="pointer-events-none absolute left-[-4%] bottom-[10%] h-[340px] w-[340px] rounded-full bg-cyan-400/18 blur-[72px]"
      />
      <motion.div
        aria-hidden
        style={{ y: reduceMotion ? 0 : blob3Y }}
        className="pointer-events-none absolute left-[40%] top-[55%] h-[160px] w-[220px] rounded-full bg-fuchsia-500/12 blur-[64px]"
      />

      <div className="relative z-10 mx-auto max-w-[900px]">

        {/* Header */}
        <ScrollReveal animation="fade-up" offset={["start 90%", "center 80%"]} className="mb-14">
          <p className="mb-3 font-['JetBrains_Mono'] text-[11px] text-[#565f89]">
            <span className="syn-kw">const</span> <span className="syn-var">timeline</span>
            <span className="syn-op"> = </span>
            <span className="syn-fn">getEducation</span>
            <span className="syn-punct">()</span>
          </p>

          <h2 className="font-['JetBrains_Mono'] text-[clamp(48px,9vw,88px)] leading-[0.9] tracking-tight text-[#e8ecff]">
            Edu
            <span className="gradient-text">cation</span>
          </h2>

          <div
            className="mt-4 h-px w-36"
            style={{ background: "linear-gradient(90deg, #bb9af7, #7aa2f7, transparent)" }}
          />
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-white/5">
            <motion.div
              className="w-full bg-gradient-to-b from-[#8b5cf6] via-[#3b82f6] to-[#06b6d4]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="flex flex-col gap-8">
            {education.map((edu, i) => (
              <ScrollReveal
                key={edu.degree}
                animation="fade-up"
                offset={["start 95%", "center 85%"]}
                delayOffset={i * 0.05}
                className="relative pl-14"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-[12px] top-2 h-[15px] w-[15px] rounded-full border-2"
                  style={{
                    borderColor: edu.accentColor,
                    background: `${edu.accentColor}20`,
                    boxShadow: `0 0 12px ${edu.accentColor}40`,
                  }}
                />

                {/* Card */}
                <div
                  className="group interactive-surface lift-hover card-surface relative overflow-hidden rounded-xl border-l-[3px] p-6 transition-shadow duration-200 hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                  style={{ borderLeftColor: edu.accentColor }}
                >
                  <div
                    className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover:scale-x-100"
                    style={{ background: `linear-gradient(90deg, ${edu.accentColor}, transparent)` }}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <GraduationCap size={14} className={edu.accentText} />
                        <h3 className={`font-['JetBrains_Mono'] text-[16px] font-bold ${edu.accentText}`}>
                          {edu.degree}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 mb-1">
                        <MapPin size={11} className="text-white/30" />
                        <p className="font-['JetBrains_Mono'] text-[12px] text-white/55">{edu.school}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar size={11} className="text-white/30" />
                        <p className="font-['JetBrains_Mono'] text-[11px] text-white/35">{edu.period}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 sm:flex-col sm:items-end">
                      <span
                        className="font-['JetBrains_Mono'] text-[20px] font-bold"
                        style={{ color: edu.accentColor }}
                      >
                        {edu.grade}
                      </span>
                      {edu.status === "Current" && (
                        <span className="inline-flex items-center gap-1.5 border border-[#9ece6a]/30 bg-[#9ece6a]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.15em] text-[#9ece6a]/90">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#9ece6a] status-dot-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
