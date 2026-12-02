"use client";

import { useState, useRef, useEffect } from "react";

type Msg = { role: "user" | "assistant"; content: string };

// Render the small subset of markdown the assistant uses (**bold**, *italic*,
// line breaks, "- " bullet lists). Content is HTML-escaped first so nothing
// from the API can inject markup; user messages stay plain text.
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderInline(s: string) {
  return escapeHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function renderMarkdown(content: string): string {
  let html = "";
  let inList = false;
  for (const line of content.split("\n")) {
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) {
      if (!inList) {
        html += '<ul class="list-disc space-y-1 pl-5">';
        inList = true;
      }
      html += `<li>${renderInline(bullet[1])}</li>`;
    } else {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      html += `${renderInline(line)}<br />`;
    }
  }
  if (inList) html += "</ul>";
  return html.replace(/(<br \/>)+$/, "");
}

export function RobotFace({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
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
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-slate-700 bg-navy-850 shadow-2xl shadow-black/60 animate-fade-up">
          <div className="flex items-center justify-between bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-4 py-3">
            <div className="flex items-center gap-3">
              <RobotFace />
              <p className="font-bold text-white">Web Automate Assistant</p>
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
                {m.role === "assistant" ? (
                  <div dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }} />
                ) : (
                  m.content
                )}
              </div>
            ))}
            {busy && (
              <div className="max-w-[85%] rounded-2xl bg-slate-800 px-3 py-2 text-slate-400">
                Typing…
              </div>
            )}
            <div ref={bottomRef} />
          </div>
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
            className="hidden items-center gap-2 rounded-full border border-slate-700 bg-navy-850 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-black/50 min-[420px]:flex"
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
          className="chat-glow-pulse animate-floaty relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green text-white shadow-lg shadow-black/50 transition hover:scale-105"
          aria-label={open ? "Close chat" : "Open chat with Web Automate"}
        >
          <span aria-hidden="true" className="chat-button-ring absolute inset-0 rounded-full bg-teal-400/50" />
          <span aria-hidden="true" className="chat-button-ring-delayed absolute inset-0 rounded-full border-2 border-emerald-400/60" />
          <span className="relative">{open ? <span className="text-2xl leading-none">✕</span> : <RobotFace />}</span>
          <span className="absolute right-0 top-0 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-navy-900 bg-emerald-400" />
          </span>
        </button>
      </div>
    </div>
  );
}
