"use client";

import { useState, useRef, useEffect } from "react";
import { FREE_DEMO_HREF } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

function RobotFace() {
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
      <rect x="10" y="14" width="28" height="24" rx="7" fill="white" />
      <line x1="24" y1="14" x2="24" y2="8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="6" r="2.5" fill="white" />
      <circle cx="18" cy="25" r="2.5" fill="#0a1128" />
      <circle cx="30" cy="25" r="2.5" fill="#0a1128" />
      <rect x="18" y="31" width="12" height="2.5" rx="1.25" fill="#0a1128" />
    </svg>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hey! I'm the Web Automate assistant. Ask me about our websites, scheduling, AI chatbot, voice receptionist, or SEO — we build for service businesses anywhere in the U.S. — or tap Get a Free Demo to start.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            data.reply ||
            data.error ||
            "Sorry — something went wrong. Try the demo form and we'll reach out within 24 hours.",
        },
      ]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "Sorry — the chat is having trouble right now. Use the demo form below or email infowebautomate@gmail.com and we'll reach out within 24 hours.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-700 bg-navy-850 shadow-2xl shadow-black/60 animate-fade-up">
          <div className="flex items-center justify-between bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-4 py-3">
            <div>
              <p className="font-bold text-white">Web Automate Assistant</p>
              <p className="text-xs text-white/80">Answers about our services &amp; free demo</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full bg-black/20 px-3 py-1 text-white hover:bg-black/30"
            >
              ✕
            </button>
          </div>
          <div className="h-80 overflow-y-auto space-y-3 p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-brand-blue text-white"
                    : "bg-slate-800 text-slate-100"
                }`}
              >
                {m.content}
              </div>
            ))}
            {busy && (
              <div className="max-w-[85%] rounded-2xl bg-slate-800 px-3 py-2 text-slate-400">
                Typing…
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <a
            href={FREE_DEMO_HREF}
            className="mx-3 mb-1 mt-3 block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-4 py-2.5 text-center text-sm font-bold text-white"
          >
            Get a Free Demo
          </a>
          <form
            className="flex gap-2 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our services…"
              className="min-w-0 flex-1 rounded-full border border-slate-600 bg-navy-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-brand-teal focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
      <div className="flex items-center gap-3">
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-full border border-slate-700 bg-navy-850 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-black/50"
          >
            Chat with us
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Online
            </span>
          </button>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="animate-floaty relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green text-white shadow-lg shadow-black/50 transition hover:scale-105"
          aria-label={open ? "Close chat" : "Open chat with Web Automate"}
        >
          {open ? <span className="text-2xl leading-none">✕</span> : <RobotFace />}
          <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-navy-900 bg-emerald-400" />
        </button>
      </div>
    </div>
  );
}
