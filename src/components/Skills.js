"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { ScrollReveal } from "./ScrollReveal";

const languages = [
  {
    name: "Java",
    note: "OOP , DSA",
    accent: "#f7768e",
    bar: "#f7768e",
  },
  {
    name: "Python",
    note: "ML",
    accent: "#7dcfff",
    bar: "#7dcfff",
  },
  {
    name: "JS",
    note: "Web, Node, full stack",
    accent: "#e0af68",
    bar: "#e0af68",
  },
];

const skillCategories = [
  {
    index: "01",
    category: "Frontend",
    label: "UI / Interface",
    accentColor: "#7aa2f7",
    accentText: "text-[#7aa2f7]",
    accentBar: "from-[#7aa2f7]",
    accentRule: "from-[#7aa2f7]/45",
    accentIndexColor: "text-[#7aa2f7]",
    accentPillHover: "hover:border-[#7aa2f7]/45",
    skills: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    index: "02",
    category: "Backend",
    label: "Server / Data",
    accentColor: "#bb9af7",
    accentText: "text-[#bb9af7]",
    accentBar: "from-[#bb9af7]",
    accentRule: "from-[#bb9af7]/45",
    accentIndexColor: "text-[#bb9af7]",
    accentPillHover: "hover:border-[#bb9af7]/45",
    skills: ["Node.js", "Express.js", "Next.js API Routes", "MongoDB", "SQL"],
  },
  {
    index: "03",
    category: "AI & ML",
    label: "Intelligence Layer",
    accentColor: "#7dcfff",
    accentText: "text-[#7dcfff]",
    accentBar: "from-[#7dcfff]",
    accentRule: "from-[#7dcfff]/45",
    accentIndexColor: "text-[#7dcfff]",
    accentPillHover: "hover:border-[#7dcfff]/45",
    skills: ["LangChain", "RAG Pipeline", "LLMs", "Vector Databases"],
  },
  {
    index: "04",
    category: "Tools & Cloud",
    label: "Infra / DevOps",
    accentColor: "#f7768e",
    accentText: "text-[#f7768e]",
    accentBar: "from-[#f7768e]",
    accentRule: "from-[#f7768e]/45",
    accentIndexColor: "text-[#f7768e]",
    accentPillHover: "hover:border-[#f7768e]/45",
    skills: ["Cloudinary", "Vercel", "Git", "GitHub", "REST APIs", "Socket.io"],
  },
];

const totalSkills =
  skillCategories.reduce((a, c) => a + c.skills.length, 0) + languages.length;

function SkillCard({ cat, cardIndex }) {
  return (
    <ScrollReveal
      animation="fade-up"
      offset={["start 95%", "center 85%"]}
      delayOffset={cardIndex * 0.05}
      className="transform-gpu"
    >
      <div
        className="group relative overflow-hidden rounded-xl card-surface interactive-surface border-l-[3px] pl-0 transition-shadow duration-200 hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
        style={{ borderLeftColor: cat.accentColor }}
      >
        <div
          className={`absolute left-0 top-0 z-[2] h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover:scale-x-100 ${cat.accentBar} to-transparent`}
        />

        <div
          className="pointer-events-none absolute bottom-[-6px] right-[-4px] z-0 select-none font-['JetBrains_Mono'] text-[clamp(64px,10vw,96px)] font-bold leading-none tracking-tight opacity-[0.06]"
          style={{
            color: "transparent",
            WebkitTextStroke: `1px ${cat.accentColor}55`,
          }}
        >
          {cat.index}
        </div>

        <div className="relative z-[1] p-6 md:p-7">
          <div className="mb-3 flex items-center gap-2.5">
            <span
              className={`font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.2em] ${cat.accentIndexColor}`}
            >
              {cat.index}
            </span>
            <div
              className={`h-px flex-1 bg-gradient-to-r ${cat.accentRule} to-transparent`}
            />
            <span className="font-['JetBrains_Mono'] text-[10px] italic text-slate-500">
              {"// "}
              {cat.label}
            </span>
          </div>

          <h3 className="mb-4 font-['JetBrains_Mono'] text-[clamp(22px,3vw,30px)] font-bold leading-tight tracking-tight text-[#e8ecff]">
            {cat.category}
          </h3>

          <div className="mb-5 flex flex-wrap gap-1.5">
            {cat.skills.map((s) => (
              <span
                key={s}
                className={`cursor-default rounded-md border border-slate-500/25 bg-[#0f121a]/85 px-2.5 py-1 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.1em] text-slate-300/90 transition-colors duration-200 ${cat.accentPillHover}`}
              >
                {s}
              </span>
            ))}
          </div>

          <div
            className={`h-px origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out delay-75 group-hover:scale-x-100 ${cat.accentBar} to-transparent opacity-60`}
          />
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-lower relative overflow-hidden px-6 py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-[1] mx-auto max-w-[1100px]">
        <ScrollReveal
          animation="fade-up"
          offset={["start 90%", "center 80%"]}
          className="mb-12"
        >
          <p className="mb-3 font-['Fira_Code'] text-[11px] font-medium text-[#6b7280]">
            <span className="text-[#3b82f6]">import</span>{" "}
            <span className="text-[#e0e0e0]">{"{"}</span>{" "}
            <span className="text-[#8b5cf6]">skills</span>{" "}
            <span className="text-[#e0e0e0]">{"}"}</span>{" "}
            <span className="text-[#3b82f6]">from</span>{" "}
            <span className="text-[#00ff41]">'@/portfolio/skills'</span>;
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-['JetBrains_Mono'] text-[clamp(52px,10vw,96px)] leading-[0.9] tracking-tight text-[#e8ecff]">
              Tech
              <br />
              <span className="gradient-text">Stack</span>
            </h2>

            <p className="mb-1 text-right font-['JetBrains_Mono'] text-[11px] leading-[2] text-slate-500">
              <span className="syn-kw">const</span> total ={" "}
              <span className="syn-num">{totalSkills}</span>;
              <br />
              <span className="syn-kw">const</span> domains ={" "}
              <span className="syn-num">{skillCategories.length + 1}</span>;
            </p>
          </div>

          <div
            className="mt-5 h-px"
            style={{
              background:
                "linear-gradient(90deg, #7aa2f7, #bb9af7 50%, transparent)",
            }}
          />
        </ScrollReveal>

        <ScrollReveal
          animation="fade-up"
          offset={["start 95%", "center 85%"]}
          className="mb-8"
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-[#b8ff7a]">
              Languages
            </span>
            <div className="h-px max-w-[120px] flex-1 bg-gradient-to-r from-[#b8ff7a]/45 to-transparent" />
            <span className="font-['JetBrains_Mono'] text-[10px] text-slate-500">
              <span className="syn-cmt">{"// core languages"}</span>
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="interactive-surface lift-hover card-surface rounded-xl border-l-[3px] p-5 transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
                style={{ borderLeftColor: lang.bar }}
              >
                <p
                  className="font-['JetBrains_Mono'] text-lg font-bold tracking-tight"
                  style={{ color: lang.accent }}
                >
                  {lang.name}
                </p>
                <p className="mt-2 font-['JetBrains_Mono'] text-[10px] leading-relaxed text-slate-400/95">
                  {lang.note}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.index} cat={cat} cardIndex={i} />
          ))}
        </div>

        <ScrollReveal
          animation="fade-up"
          offset={["start 95%", "center 90%"]}
          className="mt-10 text-center font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.2em] text-slate-500"
        >
          <span className="syn-cmt">
            {"// Always learning · Always building"}
          </span>
        </ScrollReveal>
      </div>
    </section>
  );
}
