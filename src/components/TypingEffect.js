"use client";

import { useState, useEffect } from "react";

const phrases = [
  "AI Full Stack Developer",
  "Building intelligent systems",
  "AI-powered apps, built end to end",
  "Full stack. No handoffs. Just results.",
];

export default function TypingEffect() {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const speed = isDeleting ? 38 : 72;

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        setDisplayText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1400);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <div className="min-h-[3rem] font-['JetBrains_Mono'] text-base md:text-lg">
      <span className="syn-cmt">{"// "}</span>
      <span className="text-[#e8ecff]/92">{displayText}</span>
      <span
        className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-0.5 bg-cyan-400 align-middle terminal-cursor"
        aria-hidden
      />
    </div>
  );
}
