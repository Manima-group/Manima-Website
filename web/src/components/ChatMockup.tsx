"use client";
// Scripted demonstration only. It does not call any AI model.
// The whole conversation is in the HTML (search engines, screen readers, no JavaScript and
// reduced motion all see it). With motion allowed, it plays once when scrolled into view:
// the assistant "types", then each message slides in. Space for every message is reserved,
// so nothing below the mockup moves while it plays.
import { useEffect, useRef, useState } from "react";

export type ChatLine = { from: "bot" | "user"; text: string };

export function ChatMockup({
  title,
  subtitle,
  messages,
  caption,
  variant = "chat",
}: {
  title: string;
  subtitle: string;
  messages: ChatLine[];
  caption: string;
  variant?: "chat" | "voice";
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(messages.length);
  const [typing, setTyping] = useState(-1);
  const [run, setRun] = useState(0);
  const [canReplay, setCanReplay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const timers: number[] = [];
    setShown(0);
    setCanReplay(false);
    const play = () => {
      let t = 250;
      messages.forEach((m, i) => {
        if (m.from === "bot") {
          timers.push(window.setTimeout(() => setTyping(i), t));
          t += 650 + Math.min(900, m.text.length * 8);
        } else {
          t += 500;
        }
        timers.push(window.setTimeout(() => { setTyping(-1); setShown(i + 1); }, t));
        t += 350;
      });
      timers.push(window.setTimeout(() => setCanReplay(true), t));
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [messages, run]);

  return (
    <figure ref={ref} className="mock border border-line bg-white">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line bg-mist px-4 py-3 sm:flex-nowrap sm:px-5">
        <span aria-hidden="true" className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-navy-900 font-serif text-base text-white">K</span>
        <span className="min-w-[60%] flex-1 sm:min-w-0">
          <span className="block truncate text-sm font-semibold text-ink">{title}</span>
          <span className="flex items-center gap-1.5 text-xs text-body">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            {subtitle}
          </span>
        </span>
        <span className="ml-12 flex-none rounded-[3px] bg-white px-2 py-0.5 text-[0.7rem] font-semibold text-orange-700 ring-1 ring-orange-200 sm:ml-0">Scripted demonstration</span>
      </div>

      {variant === "voice" && (
        <div aria-hidden="true" className="flex items-end justify-center gap-[3px] border-b border-line px-5 py-4" data-draw>
          {[30, 55, 40, 80, 60, 95, 70, 45, 85, 50, 65, 35, 75, 55, 90, 40, 60, 30, 50, 70, 45, 80, 35, 55].map((h, i) => (
            <span key={i} className="mock-bar block w-[3px] rounded-full bg-orange-600" style={{ height: `${Math.round(h * 0.32)}px`, ["--i" as string]: i % 12 }} />
          ))}
        </div>
      )}

      <div className="space-y-3 p-4 text-[0.93rem] leading-6 sm:p-5">
        {messages.map((m, i) => {
          const bot = m.from === "bot";
          const hidden = i >= shown;
          return (
            <div key={i} className={`relative flex ${bot ? "justify-start" : "justify-end"}`}>
              <p
                data-state={hidden ? "hidden" : "shown"}
                className={`chat-msg max-w-[85%] rounded-[4px] px-3.5 py-2.5 ${bot ? "bg-mist text-ink" : "bg-orange-700 text-white"}`}
              >
                {variant === "voice" && <span className={`mb-0.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] ${bot ? "text-orange-700" : "text-orange-100"}`}>{bot ? "Kokila" : "Caller"}</span>}
                {m.text}
              </p>
              {typing === i && (
                <span aria-hidden="true" className="chat-typing flex items-center gap-1 rounded-[4px] bg-mist px-3.5 py-3.5">
                  <span /><span /><span />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {variant === "chat" && (
        <div aria-hidden="true" className="flex items-center gap-3 border-t border-line px-4 py-3 sm:px-5">
          <span className="flex-1 truncate rounded-[4px] border border-line px-3 py-2 text-sm text-slate-400">Type a message…</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-orange-700 text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>
      )}

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-xs text-body sm:px-5">
        <span>{caption}</span>
        {canReplay && (
          <button type="button" onClick={() => setRun((r) => r + 1)} className="font-semibold text-orange-700 underline-offset-2 hover:underline">
            Replay
          </button>
        )}
      </figcaption>
    </figure>
  );
}
