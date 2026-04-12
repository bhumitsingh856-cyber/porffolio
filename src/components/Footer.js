"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram, Phone, MapPin, Send, Loader2 } from "lucide-react";

// For the scroll-reveal effect on nested elements
import { ScrollReveal } from "./ScrollReveal";

const contacts = [
  {
    Icon: Mail,
    label: "Email",
    value: "bhumits893@gmail.com",
    href: "mailto:bhumits893@gmail.com",
    accentText: "text-[#3b82f6]",
    accentBar: "from-[#3b82f6]",
    hoverBorder: "hover:border-[#3b82f6]/25",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+91 9752886328",
    href: "tel:+919752886328",
    accentText: "text-[#8b5cf6]",
    accentBar: "from-[#8b5cf6]",
    hoverBorder: "hover:border-[#8b5cf6]/25",
  },
  {
    Icon: MapPin,
    label: "Location",
    value: "Indore, India",
    href: null,
    accentText: "text-[#a78bfa]",
    accentBar: "from-[#fbbf24]",
    hoverBorder: "hover:border-[#fbbf24]/25",
  },
];

const socials = [
  { Icon: Github,    label: "GitHub",    href: "https://github.com/bhumitsingh856-cyber/" },
  { Icon: Linkedin,  label: "LinkedIn",  href: "https://www.linkedin.com/in/bhumit-singh-220015327" },
  { Icon: Instagram, label: "Instagram", href: "https://instagram.com/crazyx148" },
];

function ContactCard({ item }) {
  const Inner = (
    <div className="relative overflow-hidden">
      <div
        className={`absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r transition-transform duration-300 ease-out group-hover:scale-x-100 ${item.accentBar} to-transparent`}
      />
      <div className="p-5">
        <div className="flex items-start gap-3.5">
          <item.Icon
            size={14}
            className={`mt-0.5 shrink-0 opacity-75 ${item.accentText}`}
          />
          <div>
            <p className="mb-1 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.18em] text-white/45">
              {item.label}
            </p>
            <p className={`font-['JetBrains_Mono'] text-[12px] tracking-[0.01em] text-white/80 transition-colors duration-200 ${item.href ? `group-hover:${item.accentText}` : ""}`}>
              {item.value}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        className={`group block border border-white/6 bg-[#0a0a18]/60 backdrop-blur-md transition-all duration-300 hover:bg-[#0e0e1e]/80 ${item.hoverBorder}`}
      >
        {Inner}
      </a>
    );
  }
  return (
    <div className={`group border border-white/6 bg-[#0a0a18]/60 backdrop-blur-md transition-all duration-300 hover:bg-[#0e0e1e]/80 ${item.hoverBorder}`}>
      {Inner}
    </div>
  );
}

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      await fetch("https://formsubmit.co/ajax/bhumits893@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `New Portfolio Message from ${form.name}`,
        })
      });
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      console.error(err);
      // Failsafe mostly for logging, formsubmit rarely fails
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="section-lower relative overflow-hidden px-6 py-28">

      {/* Ambient blurs */}
      <div className="pointer-events-none absolute left-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[#00ff41]/[0.05] blur-[100px]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[10%] h-[420px] w-[420px] rounded-full bg-[#22d3ee]/[0.05] blur-[100px]" />
      <div className="pointer-events-none absolute left-[40%] top-[40%] h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-[80px]" />

      <div className="relative z-[1] mx-auto max-w-[1200px]">

        {/* ── Header ── */}
        <ScrollReveal animation="fade-up" offset={["start 90%", "center 80%"]} className="mb-14">
          <p className="mb-4 font-['JetBrains_Mono'] text-[11px] text-white/25">
            <span className="text-[#22d3ee]/50">user@portfolio</span>
            <span className="text-white/15">:</span>
            <span className="text-[#a78bfa]/40">~</span>
            <span className="text-white/15">$ </span>
            <span className="text-[#00ff41]/50">contact --reach-out</span>
          </p>

          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-[clamp(44px,8vw,80px)] leading-[0.88] tracking-[-0.01em] text-[#e0e0e0] font-['JetBrains_Mono']">
              Let's Build
              <br />
              <span style={{ color: "transparent", WebkitTextStroke: "1px rgba(0,255,65,0.2)" }}>
                Together
              </span>
            </h2>

            {/* Availability badge */}
            <div className="mb-2 flex items-center gap-2.5 border border-[#00ff41]/15 bg-[#00ff41]/[0.03] px-4 py-2.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2 shrink-0 rounded-full bg-[#9ece6a] status-dot-pulse" />
              <span className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.2em] text-[#9ece6a]/85">
                [STATUS: AVAILABLE]
              </span>
            </div>
          </div>

          <div
            className="mt-6 h-px"
            style={{ background: "linear-gradient(90deg, #00ff41, rgba(34,211,238,0.3) 50%, transparent)" }}
          />
        </ScrollReveal>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">

          {/* Left / Form - Takes up more space */}
          <ScrollReveal animation="fade-up" offset={["start 92%", "center 75%"]} className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-xl border border-cyan-500/20 bg-[#0a0f1a]/80 backdrop-blur-xl shadow-2xl">
              <div className="pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-r from-cyan-500/20 via-pink-500/10 to-violet-500/20 opacity-50 blur-lg -z-10" />
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-500 via-pink-400 to-violet-500" />

              <form onSubmit={handleSubmit} className="relative z-10 p-6 md:p-10">
                <div className="mb-6">
                  <h3 className="font-['JetBrains_Mono'] text-2xl font-bold text-white mb-2">Send a Message</h3>
                  <p className="font-['JetBrains_Mono'] text-[12px] text-gray-400">Have a project in mind? Let's discuss your ideas.</p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-cyan-400/90 font-semibold">
                      <span className="text-pink-400">{">"} </span> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      placeholder="John Doe"
                      className={`w-full rounded-lg border bg-[#0d121f]/80 px-4 py-3 font-['JetBrains_Mono'] text-[13px] text-white placeholder-slate-600 outline-none transition-all duration-300 ${
                        focusedField === 'name' ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/10' : 'border-cyan-500/20 hover:border-cyan-500/30'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="mb-2 block font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-cyan-400/90 font-semibold">
                      <span className="text-cyan-300">{">"} </span> Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      placeholder="your@email.com"
                      className={`w-full rounded-lg border bg-[#0d121f]/80 px-4 py-3 font-['JetBrains_Mono'] text-[13px] text-white placeholder-slate-600 outline-none transition-all duration-300 ${
                        focusedField === 'email' ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/10' : 'border-cyan-500/20 hover:border-cyan-500/30'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="mb-2 block font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.18em] text-cyan-400/90 font-semibold">
                    <span className="text-violet-400">{">"}</span> Your Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={4}
                    placeholder="Tell me about your project, requirements, or just say hello..."
                    className={`w-full resize-none rounded-lg border bg-[#0d121f]/80 px-4 py-3 font-['JetBrains_Mono'] text-[13px] leading-[1.7] text-white placeholder-slate-600 outline-none transition-all duration-300 ${
                      focusedField === 'message' ? 'border-violet-400/60 shadow-lg shadow-violet-500/10' : 'border-cyan-500/20 hover:border-cyan-500/30'
                    }`}
                  />
                </div>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={sending || sent}
                    className="group relative inline-flex items-center gap-2.5 rounded-lg border border-cyan-400/50 bg-[#00ff41]/10 px-8 py-3.5 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-[#00ff41] transition-all duration-300 hover:bg-[#00ff41]/20 hover:border-[#00ff41] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>
                      {sending ? <Loader2 size={14} className="inline-block animate-spin" /> : sent ? <span className="text-white">✓</span> : <Send size={14} />}
                    </span>
                    {sending ? <span>Sending...</span> : sent ? <span className="text-white">Sent!</span> : <span>Send Message</span>}
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>

          {/* Right / Contact Cards & Socials */}
          <ScrollReveal animation="fade-up" offset={["start 95%", "center 85%"]} className="flex flex-col gap-8 lg:col-span-2 lg:pt-4">
            
            {/* Contact Cards */}
            <div className="flex flex-col gap-3">
              <p className="mb-1 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.2em] text-white/30 font-semibold">
                {"// Contact Details"}
              </p>
              {contacts.map((item, i) => (
                <ScrollReveal key={item.label} animation="scale-up" delayOffset={i * 0.05}>
                  <ContactCard item={item} />
                </ScrollReveal>
              ))}
            </div>

            {/* Social icons */}
            <div>
              <p className="mb-4 font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.2em] text-white/30 font-semibold">
                {"// Connect"}
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ Icon, label, href }, i) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="interactive-surface lift-hover flex h-12 w-12 items-center justify-center rounded border border-[#565f89]/25 bg-[#1a1b26]/50 backdrop-blur-sm text-[#c0caf5]/60 transition-all duration-200 hover:border-[#3b82f6]/40 hover:bg-[#1f2030] hover:text-[#3b82f6] hover:shadow-[0_6px_24px_rgba(59,130,246,0.15)] hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

          </ScrollReveal>

        </div>

        {/* ── Bottom bar ── */}
        <ScrollReveal animation="fade-up" offset={["start 100%", "center 95%"]} className="mt-20">
          <div
            className="mb-8 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(0,255,65,0.15) 30%, rgba(34,211,238,0.15) 70%, transparent)" }}
          />
          <div className="flex flex-wrap items-center justify-between font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.15em] text-white/20 px-2">
            <span>{"// "} © {new Date().getFullYear()} Bhumit Singh</span>
            <span className="text-[#00ff41]/30 hover:text-[#00ff41]/60 transition-colors">Built with Next.js + Framer Motion</span>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}