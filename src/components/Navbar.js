"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X } from "lucide-react";
const NAV_LINKS = [
  { href: "#about", label: "about.py", color: "#3b82f6", lightColor: "#2563eb" },
  { href: "#projects", label: "projects.js", color: "#8b5cf6", lightColor: "#7c3aed" },
  { href: "#skills", label: "skills.json", color: "#a78bfa", lightColor: "#a855f7" },
  { href: "#contact", label: "contact.md", color: "#ec4899", lightColor: "#db2777" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-50 py-3 px-6 transition-all duration-500 font-['Fira_Code'] ${
          scrolled
            ? "bg-[#050510]/95 backdrop-blur-md border-b border-[rgba(59,130,246,0.15)] shadow-sm dark:bg-[#050510]/95 light-mode:bg-white/90 light-mode:border-b light-mode:border-gray-200"
            : "bg-transparent dark:bg-transparent light-mode:bg-transparent"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Terminal-style logo */}
          <Link href="/" className="group flex items-center gap-1.5 text-[13px] font-medium">
            <span className="text-[#3b82f6] dark:text-[#3b82f6] light-mode:text-blue-600">import</span>
            <span className="text-[#e0e0e0] dark:text-[#e0e0e0] light-mode:text-gray-600">{"{"}</span>
            <span className="text-[#a78bfa] dark:text-[#a78bfa] light-mode:text-purple-600">Bhumit</span>
            <span className="text-[#e0e0e0] dark:text-[#e0e0e0] light-mode:text-gray-600">{"}"}</span>
            <span className="text-[#3b82f6] dark:text-[#3b82f6] light-mode:text-blue-600">from</span>
            <span className="text-[#00ff41] dark:text-[#00ff41] light-mode:text-green-600">'./dev'</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-1 text-[11px] tracking-wide bg-[#0c1024]/50 border border-[rgba(59,130,246,0.1)] rounded-md p-1 shadow-sm light-mode:bg-gray-100 light-mode:border-gray-200">
              {NAV_LINKS.map(({ href, label, color, lightColor }) => (
                <Link
                  key={label}
                  href={href}
                  className="relative group px-3 py-1.5 rounded-sm text-[#9ca3af] dark:text-[#9ca3af] light-mode:text-gray-600 hover:text-[#e0e0e0] dark:hover:text-[#e0e0e0] hover:bg-[rgba(59,130,246,0.1)] transition-colors duration-300 flex items-center gap-1.5"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ color }}>{">"}</span>
                  {label}
                  <span
                    className="absolute bottom-0 left-2 right-2 h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ background: color }}
                  />
                </Link>
              ))}
            </div>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-md border border-[rgba(59,130,246,0.2)] text-[#e0e0e0] hover:bg-[rgba(59,130,246,0.1)] transition-colors light-mode:border-gray-300 light-mode:text-gray-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="fixed inset-y-0 right-0 z-40 w-64 bg-[#050510] border-l border-[rgba(59,130,246,0.15)] shadow-2xl flex flex-col pt-24 px-6 md:hidden light-mode:bg-white light-mode:border-gray-200"
          >
            <div className="flex flex-col gap-4 font-['Fira_Code'] text-[13px] tracking-wide">
              {NAV_LINKS.map(({ href, label, color, lightColor }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative group px-4 py-3 rounded-md border border-[rgba(59,130,246,0.05)] bg-[#0c1024] text-[#e0e0e0] hover:bg-[rgba(59,130,246,0.1)] transition-colors duration-300 flex items-center gap-2 light-mode:bg-gray-50 light-mode:text-gray-800 light-mode:border-gray-200"
                >
                  <span style={{ color }}>{">_"}</span>
                  {label}
                </Link>
              ))}

            </div>
            
            <div className="mt-auto pb-8 text-[10px] text-[#6b7280] font-['Fira_Code'] text-center">
              /* navigation.json loaded */
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
