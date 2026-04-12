"use client";

import axios from "axios";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { X, Send, Terminal, Loader2, Copy, Check, ChevronDown } from "lucide-react";

const SUGGESTIONS = [
  "npm run get-projects",
  "cat tech-stack.json",
  "./check-availability.sh",
  "node query.js --topic='ORION'",
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-1" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-sm bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          style={{
            animation: "terminal-blink 1s infinite",
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }
  return (
    <button
      onClick={handleCopy}
      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-white/10"
      title="Copy response"
    >
      {copied ? (
        <Check size={11} className="text-[#00ff41]" />
      ) : (
        <Copy size={11} className="text-[#6b7280]" />
      )}
    </button>
  );
}

function AIMessageContent({ content }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => (
          <p className="mb-2 last:mb-0 leading-[1.6] text-[#e0e0e0]">{children}</p>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-[#00ff41]">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-[#6b7280]">/* {children} */</em>
        ),
        h1: ({ children }) => (
          <h1 className="mb-2 text-[12px] font-bold uppercase tracking-widest text-[#3b82f6]">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="mb-1.5 text-[11px] font-semibold text-[#a78bfa]">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="mb-1 text-[10px] text-[#06b6d4]">{children}</h3>
        ),
        ul: ({ children }) => (
          <ul className="mb-2 space-y-1.5 last:mb-0 pl-1">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-2 ml-4 list-decimal space-y-1.5 last:mb-0 text-[#8b5cf6]">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="flex gap-2">
            <span className="text-[#ec4899]">-</span>
            <span className="leading-[1.6] text-[#e0e0e0]">{children}</span>
          </li>
        ),
        code: ({ inline, children }) =>
          inline ? (
            <code className="bg-[#0c1024] text-[#06b6d4] px-1.5 py-0.5 rounded text-[11px]">
              {children}
            </code>
          ) : (
            <pre className="bg-[#0c1024] border border-[rgba(59,130,246,0.15)] rounded-md p-3 mt-2 mb-2 overflow-x-auto">
              <code className="text-[#e0e0e0] text-[11px]">{children}</code>
            </pre>
          ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  const time = msg.timestamp
    ? new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-1 my-2"
    >
      {isUser ? (
        <div className="flex gap-2.5 text-[12px] font-['Fira_Code'] mt-1 items-start">
          <span className="text-cyan-400 shrink-0 font-bold mt-0.5 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">
            guest@portfolio:~$
          </span>
          <div className="flex-1">
            <span className="text-white font-medium tracking-wide drop-shadow-sm">{msg.content}</span>
            {time && (
              <span className="block text-[10px] text-cyan-200/50 mt-1">{time}</span>
            )}
          </div>
        </div>
      ) : (
        <div className="group font-['Fira_Code'] text-[12px] bg-gradient-to-br from-[#1e1b4b]/80 to-[#0f172a]/80 backdrop-blur-md p-3.5 rounded-lg border border-violet-500/40 shadow-[0_4px_20px_rgba(139,92,246,0.2)] relative">
          <div className="absolute top-2 right-2">
            <CopyButton text={msg.content} />
          </div>
          <AIMessageContent content={msg.content} />
          {time && (
            <span className="block text-[10px] text-[#4b5563] mt-2 text-right">{time}</span>
          )}
        </div>
      )}
    </motion.div>
  );
}

function StreamingBubble({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="font-['Fira_Code'] text-[12px] bg-gradient-to-br from-[#1e1b4b]/80 to-[#0f172a]/80 backdrop-blur-md p-3.5 rounded-lg border border-violet-500/40 shadow-[0_4px_20px_rgba(139,92,246,0.2)] my-2"
    >
      <AIMessageContent content={text} />
      <span className="inline-block w-1.5 h-3 bg-cyan-400 ml-0.5 animate-pulse align-middle drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
    </motion.div>
  );
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "**[SYSTEM OK]** B-AI Agent connected.\nAsk anything about Bhumit's work, tech stack, or availability.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [resetConfirm, setResetConfirm] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  const scrollToBottom = useCallback((behavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, streamingText]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200);
  }, [open]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape" && open) setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  function handleScroll(e) {
    const el = e.currentTarget;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distFromBottom > 80);
  }

  async function sendMessage(text) {
    const userMsg = text.trim();
    if (!userMsg || loading) return;

    setShowSuggestions(false);
    setInput("");
    const ts = Date.now();
    setMessages((prev) => [...prev, { role: "user", content: userMsg, timestamp: ts }]);
    setLoading(true);
    setStreamingText("");

    try {
      const response = await axios.post("/api", { prompt: userMsg });
      const fullContent = response.data.content;

      // Simulate streaming word by word
      const words = fullContent.split(" ");
      let accumulated = "";
      for (let i = 0; i < words.length; i++) {
        accumulated += (i === 0 ? "" : " ") + words[i];
        setStreamingText(accumulated);
        await new Promise((r) => setTimeout(r, 18));
      }

      setStreamingText("");
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: fullContent, timestamp: Date.now() },
      ]);
    } catch (err) {
      setStreamingText("");
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "**[ERROR]** Failed to connect to sub-routine.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function handleReset() {
    if (!resetConfirm) {
      setResetConfirm(true);
      setTimeout(() => setResetConfirm(false), 2500);
      return;
    }
    setMessages([
      {
        role: "assistant",
        content:
          "**[SYSTEM OK]** B-AI Agent connected.\nAsk anything about Bhumit's work, tech stack, or availability.",
        timestamp: Date.now(),
      },
    ]);
    setShowSuggestions(true);
    setInput("");
    setResetConfirm(false);
  }

  const userMessageCount = messages.filter((m) => m.role === "user").length;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col items-end overscroll-contain sm:bottom-6 sm:right-6 sm:max-w-none">
      <AnimatePresence mode="wait">
        {!open && (
          <motion.button
            key="fab"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            type="button"
            onClick={() => setOpen(true)}
            className="group relative flex h-14 w-14 items-center justify-center  bg-gradient-to-br from-violet-600/80 to-cyan-600/80 backdrop-blur-md border border-cyan-400/50 text-white shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all duration-300 hover:scale-[1.05] hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(34,211,238,0.8)]"
            aria-label="Open portfolio assistant terminal"
          >
            <Terminal size={24} />
            <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-3 flex h-[calc(100dvh-6.5rem)] w-full min-w-0 flex-col overflow-hidden rounded-xl border border-cyan-500/40 bg-[#070b19]/70 backdrop-blur-3xl shadow-[0_0_60px_rgba(34,211,238,0.25)] sm:w-[450px] font-['Fira_Code']"
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <div className="relative shrink-0 flex items-center justify-between border-b border-cyan-500/40 bg-gradient-to-r from-violet-900/60 to-cyan-900/60 px-3 py-2 backdrop-blur-md">
              <div className="flex gap-1.5 items-center">
                <button
                  onClick={() => setOpen(false)}
                  className="group p-1 rounded-md hover:bg-white/10 transition-colors"
                  title="Close (Esc)"
                >
                  <X size={15} className="text-[#9ca3af] group-hover:text-white" />
                </button>
                <button
                  onClick={handleReset}
                  className={`p-1 rounded-md hover:bg-white/10 transition-colors text-[13px] leading-none font-bold ${
                    resetConfirm ? "text-[#ef4444]" : "text-[#9ca3af] hover:text-white"
                  }`}
                  title={resetConfirm ? "Click again to confirm" : "Reset session"}
                >
                  {resetConfirm ? "sure?" : "↺"}
                </button>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
                <span className="text-[11px] text-cyan-100 font-semibold tracking-wide drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                  bash — B-AI Agent
                </span>
                {userMessageCount > 0 && (
                  <span className="text-[9px] text-cyan-300/70">
                    {userMessageCount} command{userMessageCount !== 1 ? "s" : ""} executed
                  </span>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-[10px] text-violet-300">v2.0</span>
                <Terminal size={12} className="text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.6)]" />
              </div>
            </div>

            {/* Body */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="assistant-scroll flex flex-1 flex-col overflow-y-auto bg-transparent px-4 py-4 text-[#e0e0e0] relative"
            >
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} />
              ))}

              {loading && !streamingText && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-2.5 text-[12px] my-2"
                >
                  <span className="text-violet-400 shrink-0 font-bold drop-shadow-[0_0_5px_rgba(167,139,250,0.5)]">B-AI:~$</span>
                  <div className="bg-[#1e1b4b]/60 backdrop-blur-md p-1.5 rounded-md border border-violet-500/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                    <TypingDots />
                  </div>
                </motion.div>
              )}

              {streamingText && <StreamingBubble text={streamingText} />}

              <AnimatePresence>
                {showSuggestions && messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ delay: 0.1, duration: 0.3 }}
                    className="flex flex-col gap-2 mt-4 ml-2 border-l-2 border-[#1f2937] pl-3"
                  >
                    <span className="text-[10px] text-[#6b7280]">/* Available Commands */</span>
                    <div className="flex flex-col gap-1.5 items-start">
                      {SUGGESTIONS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => sendMessage(s)}
                          className="text-left font-['Fira_Code'] text-[11px] text-[#06b6d4] transition-colors hover:text-[#22d3ee] hover:underline"
                        >
                          $ {s}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Scroll to bottom button */}
            <AnimatePresence>
              {showScrollBtn && (
                <motion.button
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  onClick={() => scrollToBottom()}
                  className="absolute bottom-16 right-5 bg-cyan-950/80 border border-cyan-500/50 rounded-full p-1.5 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] backdrop-blur-sm"
                  title="Scroll to bottom"
                >
                  <ChevronDown size={14} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="shrink-0 border-t border-cyan-500/40 bg-[#070b19]/80 backdrop-blur-md px-3 pt-2.5 pb-3 text-[12px]">
              <div className="flex items-end gap-2">
                <span className="text-cyan-400 font-bold mb-1.5 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">❯</span>
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    e.target.style.height = "auto";
                    e.target.style.height = `${Math.min(e.target.scrollHeight, 60)}px`;
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Execute command..."
                  rows={1}
                  className="max-h-[60px] min-h-[22px] flex-1 resize-none bg-transparent py-1 font-['Fira_Code'] text-[#e0e0e0] placeholder-[#4b5563] outline-none"
                  disabled={loading}
                />
                {input.trim() && !loading && (
                  <button
                    type="button"
                    onClick={() => sendMessage(input)}
                    className="mb-1 p-1.5 rounded-md bg-cyan-900/40 border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500 hover:text-white transition-all shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:shadow-[0_0_15px_rgba(34,211,238,0.6)]"
                  >
                    <Send size={12} />
                  </button>
                )}
                {loading && <Loader2 size={12} className="animate-spin text-[#3b82f6] mb-1.5" />}
              </div>
              <div className="flex justify-between items-center mt-1 px-0.5">
                <span className="text-[9px] text-[#374151]">shift+enter for newline</span>
                <span
                  className={`text-[9px] ${input.length > 280 ? "text-[#ef4444]" : "text-[#374151]"}`}
                >
                  {input.length}/300
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}