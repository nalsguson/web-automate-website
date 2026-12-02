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

// Demo's robot face: a WHITE robot head OUTLINE (stroke-only, except the
// eyes and antenna tip, which are filled white dots). Copied exactly from
// the demo artifact's BotIcon/Icon.
export function RobotFace({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="2" />
      <path d="M12 8V4" />
      <circle cx="12" cy="3" r="1" fill="currentColor" />
      <circle cx="9" cy="13" r="1" fill="currentColor" />
      <circle cx="15" cy="13" r="1" fill="currentColor" />
      <path d="M9.5 16.5h5" />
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
      <div className="chat-wrap flex items-center gap-3">
        {!open && (
          <span
            className="chat-label pointer-events-none hidden rounded-full border border-white/15 bg-[#0d1526]/95 py-2 pl-3.5 pr-3 text-[13px] font-semibold text-white shadow-xl backdrop-blur min-[420px]:block"
            aria-hidden="true"
          >
            Chat with us <span className="ml-1 text-emerald-300">● Online</span>
          </span>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="grad-bg chat-button relative flex h-16 w-16 items-center justify-center rounded-full text-white"
          aria-label={open ? "Close chat" : "Open chat with Web Automate"}
        >
          <span aria-hidden="true" className="chat-button-ring absolute inset-0 rounded-full bg-teal-400/50" />
          <span aria-hidden="true" className="chat-button-ring-delayed absolute inset-0 rounded-full border-2 border-emerald-400/60" />
          <span className="chat-button-icon relative z-10 flex items-center justify-center">
            {open ? <span className="text-2xl font-light leading-none">×</span> : <RobotFace />}
          </span>
          <span className="absolute -right-0.5 -top-0.5 z-20 flex h-4 w-4 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#070b14] bg-emerald-400" />
          </span>
        </button>
      </div>
    </div>
  );
}
