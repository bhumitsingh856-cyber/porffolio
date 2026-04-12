import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";

// Using IDE syntax theme colors
const projects = [
  {
    id: 1,
    index: "01",
    name: "GENUI",
    tagline: "AI Frontend Builder",
    description:
      "A prompt-to-React application builder that generates complete multi-file frontend projects with structured components, integrated editor with real-time preview, AI-based error correction, downloadable code, and live shareable links.",
    tech: [
      "Next.js",
      "Motion",
      "LangChain",
      "Zustand",
      "Fireworks AI",
      "Groq",
      "CodeSandbox",
    ],
    link: "https://lnkd.in/dsCDKrNG",
    github: "https://lnkd.in/diH_BtjQ",
    image: "/genui.png",
    accentColor: "#3b82f6", // Keyword Blue
    accentText: "text-[#3b82f6]",
    accentBorder: "border-[#3b82f6]/50",
    accentBg: "bg-[#3b82f6]/[0.12]",
    accentBar: "from-[#3b82f6]",
    accentRule: "from-[#3b82f6]/60",
    accentPillBorder: "group-hover:border-[#3b82f6]",
    accentGlow: "hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]",
    year: "2026",
  },
  {
    id: 2,
    index: "02",
    name: "ORION STUDIO AI",
    tagline: "Multimodal Intelligence Platform",
    description:
      "A full-stack multimodal intelligence platform that fuses real-time web search , vision understanding,image vision understanding,image generation and Retrival Augmented Generation into a single cohesive reasoning loop orchestrated by LangChain JS.",
    tech: [
      "Next.js",
      "LangChain JS",
      "Pinecone",
      "MongoDB",
      "Groq",
      "Gemini",
      "Clerk",
      "Tailwind CSS",
    ],
    link: "https://orion-studio-sigma.vercel.app/",
    github: "https://github.com/bhumitsingh856-cyber/ORION-AI",
    image: "/orion.png",
    accentColor: "#00ff41", // String Green
    accentText: "text-[#00ff41]",
    accentBorder: "border-[#00ff41]/50",
    accentBg: "bg-[#00ff41]/[0.12]",
    accentBar: "from-[#00ff41]",
    accentRule: "from-[#00ff41]/60",
    accentPillBorder: "group-hover:border-[#00ff41]",
    accentGlow: "hover:shadow-[0_0_30px_-5px_rgba(0,255,65,0.2)]",
    year: "2026",
  },
  {
    id: 3,
    index: "03",
    name: "ORBIT",
    tagline: "Real-Time Social Platform",
    description:
      "Full-stack MERN social media application with JWT authentication, real-time chat using Socket.io, post/story features, and a dedicated AI chat module with text generation and SDXL image generation.",
    tech: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "Socket.io",
      "JWT",
      "Tailwind CSS",
    ],
    link: "https://orbit-seven-pink.vercel.app/",
    github: "https://github.com/bhumitsingh856-cyber/ORBIT",
    image: "/orbit.png",
    accentColor: "#a78bfa", // Variable Purple
    accentText: "text-[#a78bfa]",
    accentBorder: "border-[#a78bfa]/50",
    accentBg: "bg-[#a78bfa]/[0.12]",
    accentBar: "from-[#a78bfa]",
    accentRule: "from-[#a78bfa]/60",
    accentPillBorder: "group-hover:border-[#a78bfa]",
    accentGlow: "hover:shadow-[0_0_30px_-5px_rgba(167,139,250,0.3)]",
    year: "2025",
  },
];

function ProjectCard({ project, index: idx }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const isEven = idx % 2 !== 0;

  return (
    <ScrollReveal
      ref={cardRef}
      animation="perspective"
      offset={["start 98%", "center 70%"]}
      className="relative z-10 w-full parallax-layer"
    >
      <div
        className={`group relative flex flex-col overflow-hidden rounded-lg border border-zinc-600 bg-[#0c1024]/80 backdrop-blur-md transition-[transform,border-color,box-shadow,opacity] duration-300 ease-out hover:-translate-y-2 hover:border-[rgba(59,130,246,0.2)] ${project.accentGlow} md:flex-row shadow`}
      >
        {/* Soft magical corner glow via radial gradient (Performance optimized) */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-15 pointer-events-none z-0"
          style={{
            background: `radial-gradient(circle at 0% 0%, ${project.accentColor}, transparent 40%)`,
          }}
        />

        {/* Text Content */}
        <div
          className={`flex flex-col justify-center p-8 md:w-[50%] md:px-12 md:py-14 relative z-10 transition-transform duration-500 ${
            isEven ? "md:order-2" : ""
          }`}
        >
          {/* Index & Year */}
          <div className="mb-6 flex items-center gap-3">
            <span
              className={`font-['Fira_Code'] text-sm font-bold opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 ${project.accentText}`}
            >
              const
            </span>
            <span
              className={`font-['Fira_Code'] text-sm font-bold tracking-widest ${project.accentText} transition-all duration-300`}
            >
              proj_{project.index}
            </span>
            <div
              className="h-[1px] w-8 opacity-40 transition-all duration-300 group-hover:w-12"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="font-['Fira_Code'] text-[10px] uppercase text-[#6b7280]">
              /* {project.year} */
            </span>
          </div>

          <h3 className="mb-3 font-['Fira_Code'] text-[clamp(24px,3vw,36px)] font-bold leading-[1.1] text-[#e0e0e0] tracking-tight">
            {project.name}
          </h3>

          <p
            className={`mb-5 font-['Fira_Code'] text-[11px] font-medium tracking-wide opacity-80 ${project.accentText}`}
          >
            {project.tagline}
          </p>

          <p className="mb-8 font-['Fira_Code'] text-[13px] leading-[1.7] text-[#9ca3af] max-w-[95%]">
            {project.description}
          </p>

          {/* Tech Pills */}
          <div className="mb-10 flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[rgba(59,130,246,0.1)] bg-[#0a0e27] px-3 py-1.5 font-['Fira_Code'] text-[10px] text-[#9ca3af] transition-all duration-300 hover:border-[rgba(59,130,246,0.3)] hover:text-[#e0e0e0]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-auto pt-2 items-center">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group/btn relative flex items-center gap-2 overflow-hidden rounded-md border border-[rgba(59,130,246,0.2)] bg-[#111827] px-6 py-2.5 font-['Fira_Code'] text-[11px] font-medium text-[#e0e0e0] transition-all duration-300 ${project.accentPillBorder}`}
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-10"
                style={{ backgroundColor: project.accentColor }}
              />
              <ArrowUpRight
                size={14}
                className="text-[#3b82f6] transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              />
              deploy.run()
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn flex items-center gap-2 px-4 py-2.5 font-['Fira_Code'] text-[11px] font-medium text-[#6b7280] transition-colors duration-300 hover:text-[#e0e0e0]"
            >
              <Github size={14} className="text-[#a78bfa]" />
              source.view()
            </a>
          </div>
        </div>

        {/* Image Parallax Container */}
        <div
          className={`relative min-h-[280px] w-full overflow-hidden border-[rgba(59,130,246,0.05)] md:min-h-full md:w-[50%] ${
            isEven ? "md:border-r" : "md:border-l"
          }`}
        >
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-[-10%] h-[120%] w-[120%] parallax-layer"
          >
            <img
              src={project.image}
              alt={project.name}
              className="h-full w-full object-cover brightness-[0.6] saturate-[0.5] transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-[0.95] group-hover:saturate-[1.1]"
              loading="lazy"
            />
          </motion.div>

          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0c1024] via-transparent to-transparent md:bg-gradient-to-r" />
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-lower relative overflow-hidden px-6 py-28"
    >
      {/* Reduced blur radius via radial gradients to save performance */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(59,130,246,0.1) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(139,92,246,0.08) 0%, transparent 40%)",
        }}
      />

      <div className="relative z-[1] mx-auto max-w-[1100px]">
        <ScrollReveal
          animation="fade-up"
          offset={["start 90%", "center 80%"]}
          className="mb-16"
        >
          <p className="mb-3 font-['Fira_Code'] text-[11px] font-medium text-[#6b7280]">
            <span className="text-[#3b82f6]">import</span>{" "}
            <span className="text-[#e0e0e0]">{"{"}</span>{" "}
            <span className="text-[#8b5cf6]">projects</span>{" "}
            <span className="text-[#e0e0e0]">{"}"}</span>{" "}
            <span className="text-[#3b82f6]">from</span>{" "}
            <span className="text-[#00ff41]">'@/portfolio/projects'</span>;
          </p>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-['Fira_Code'] text-[clamp(40px,7vw,80px)] font-bold leading-[1.1] text-[#e0e0e0] tracking-tight">
              <span className="text-[#8b5cf6]">function</span>{" "}
              <span className="text-[#3b82f6]">Works</span>() {"{"}
            </h2>

            <div className="mb-2 text-right font-['Fira_Code'] text-[12px] leading-[2] text-[#9ca3af] border-l border-[rgba(59,130,246,0.2)] pl-5">
              <div>
                <span className="text-[#ec4899]">const</span> length ={" "}
                <span className="text-[#f59e0b]">{projects.length}</span>;
              </div>
            </div>
          </div>

          <div
            className="mt-8 h-[1px] opacity-40 origin-left"
            style={{
              background:
                "linear-gradient(90deg, #3b82f6, #ec4899 50%, transparent)",
            }}
          />
        </ScrollReveal>

        <div className="flex flex-col gap-10 lg:gap-16">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
        <h1 className=" text-[clamp(40px,7vw,80px)]">
        {"}"}

        </h1>
        <ScrollReveal
          animation="fade-up"
          offset={["start 95%", "center 90%"]}
          className="mt-16 text-center font-['Fira_Code'] text-[11px] text-[#6b7280]"
        >
          /* Loading more projects from repository... */
        </ScrollReveal>
      </div>
    </section>
  );
}
