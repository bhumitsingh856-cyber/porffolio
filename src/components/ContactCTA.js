"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";
import { Send, Loader2 } from "lucide-react";

export default function ContactCTA() {
  const sectionRef = useRef(null);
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
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section ref={sectionRef} id="contact-form" className="section-lower relative overflow-hidden px-6 py-32">
      {/* Static gradient backgrounds - no animations */}
      <div className="pointer-events-none absolute left-[8%] top-[0%] h-[480px] w-[480px] rounded-full bg-pink-500/15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-[0%] right-[8%] h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[100px]" />
      <div className="pointer-events-none absolute left-[15%] top-[30%] h-[200px] w-[240px] rounded-full bg-violet-500/10 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Header */}
        <ScrollReveal animation="fade-up" offset={["start 90%", "center 80%"]} className="mb-12 text-center">
          <p className="mb-4 font-['JetBrains_Mono'] text-[10px] font-semibold tracking-widest text-cyan-400/80 uppercase">
            <span className="animate-pulse">●</span> Collaborate With Me
          </p>

          <div className="interactive-surface mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-pink-600/15 shadow-[0_0_40px_rgba(34,211,238,0.2),inset_0_0_20px_rgba(34,211,238,0.1)]">
            <Send size={24} className="text-cyan-300" />
          </div>

          <h3 className="mb-4 font-['JetBrains_Mono'] text-[clamp(32px,6vw,48px)] font-bold leading-[1.1] text-white">
            Let's <span className="bg-gradient-to-r from-cyan-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">Build</span> Something <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Amazing</span>
          </h3>

          <p className="mx-auto max-w-lg font-['JetBrains_Mono'] text-[13px] leading-[1.8] text-gray-400">
            Have a project in mind? Need a developer? Let's discuss your ideas and turn them into reality. I'm always open to collaborations!
          </p>
        </ScrollReveal>

        <ScrollReveal animation="scale-up" offset={["start 92%", "center 75%"]} className="relative overflow-hidden rounded-xl backdrop-blur-lg border border-cyan-500/25">
          {/* Animated gradient border */}
          <div className="pointer-events-none absolute -inset-px rounded-xl bg-gradient-to-r from-cyan-500/30 via-pink-500/20 to-violet-500/30 opacity-60 blur-lg -z-10" />
          
          {/* Corner accents */}
          <span className="pointer-events-none absolute -left-px -top-px h-5 w-5 border-l-2 border-t-2 border-cyan-400/70" />
          <span className="pointer-events-none absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-pink-400/70" />
          <span className="pointer-events-none absolute -right-px -top-px h-5 w-5 border-r-2 border-t-2 border-violet-400/60" />
          <span className="pointer-events-none absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-cyan-400/60" />

          <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-500 via-pink-400 to-violet-500" />

          <form onSubmit={handleSubmit} className="relative z-10 p-8 md:p-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Name */}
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
                  className={`w-full rounded-lg border bg-gradient-to-br from-slate-900/60 to-slate-800/60 px-4 py-3.5 font-['JetBrains_Mono'] text-[13px] text-white placeholder-slate-500 outline-none backdrop-blur transition-all duration-300 ${
                    focusedField === 'name'
                      ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/20'
                      : 'border-cyan-500/20 hover:border-cyan-500/30'
                  }`}
                />
              </div>

              {/* Email */}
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
                  className={`w-full rounded-lg border bg-gradient-to-br from-slate-900/60 to-slate-800/60 px-4 py-3.5 font-['JetBrains_Mono'] text-[13px] text-white placeholder-slate-500 outline-none backdrop-blur transition-all duration-300 ${
                    focusedField === 'email'
                      ? 'border-cyan-400/60 shadow-lg shadow-cyan-500/20'
                      : 'border-cyan-500/20 hover:border-cyan-500/30'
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
                rows={5}
                placeholder="Tell me about your project, requirements, or just say hello..."
                className={`w-full resize-none rounded-lg border bg-gradient-to-br from-slate-900/60 to-slate-800/60 px-4 py-3.5 font-['JetBrains_Mono'] text-[13px] leading-[1.7] text-white placeholder-slate-500 outline-none backdrop-blur transition-all duration-300 ${
                  focusedField === 'message'
                    ? 'border-violet-400/60 shadow-lg shadow-violet-500/20'
                    : 'border-cyan-500/20 hover:border-cyan-500/30'
                }`}
              />
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                disabled={sending || sent}
                className="group relative inline-flex items-center gap-2.5 rounded-lg border border-cyan-400/50 bg-gradient-to-r from-cyan-600/40 to-pink-600/30 px-8 py-4 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/40 hover:border-cyan-300/70 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <span>
                  {sending ? (
                    <Loader2 size={14} className="inline-block" />
                  ) : sent ? (
                    <span className="text-cyan-300">✓</span>
                  ) : (
                    <Send size={14} />
                  )}
                </span>
                {sending ? (
                  <span>Sending Message...</span>
                ) : sent ? (
                  <span className="text-green-300">Message Sent!</span>
                ) : (
                  <span>Send Message</span>
                )}
              </button>

            </div>
          </form>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" offset={["start 95%", "center 90%"]} className="mt-8 text-center font-['JetBrains_Mono'] text-[11px] text-slate-500">
          <span className="text-cyan-500/60">{"{"}</span> Open for freelance & full-time opportunities <span className="text-cyan-500/60">{"}"}</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
                