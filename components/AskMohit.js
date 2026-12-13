"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SUGGESTIONS, sources } from "../lib/knowledge";

const byId = Object.fromEntries(sources.map((s) => [s.id, s]));

// Turns "[S3]" into a link to that part of the page, and "[R2]" into a link to that file or README
// section on GitHub.
function withCitations(text, onJump, repoRefs = {}) {
  return text.split(/(\[[SR]\d+\])/g).map((part, i) => {
    const m = part.match(/^\[([SR]\d+)\]$/);
    const ref = m && repoRefs[m[1]];
    if (ref)
      return (
        <a
          key={i}
          href={ref.url}
          target="_blank"
          rel="noopener"
          title={`Open on GitHub: ${ref.label}`}
          className="mx-0.5 inline-flex -translate-y-px items-center rounded border border-line bg-raised px-1.5 align-middle font-mono text-[11px] text-muted no-underline hover:border-mark hover:text-ink"
        >
          {ref.label.split(" · ").slice(0, 2).join(" · ")} ↗
        </a>
      );
    const src = m && byId[m[1]];
    if (!src) return m ? null : <span key={i}>{part}</span>;
    return (
      <button
        key={i}
        onClick={() => onJump(src.anchor)}
        title={src.title}
        className="mx-0.5 inline-flex -translate-y-px items-center rounded border border-line bg-raised px-1.5 align-middle font-mono text-[11px] text-muted hover:border-mark hover:text-ink"
      >
        {src.title}
      </button>
    );
  });
}

// **bold** and `code` inside one line of an answer; citation tags are handled inside each piece.
function inline(text, onJump, refs, key) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    const k = `${key}-${i}`;
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={k} className="font-semibold">{withCitations(part.slice(2, -2), onJump, refs)}</strong>;
    if (/^`[^`]+`$/.test(part)) return <code key={k} className="rounded bg-raised px-1 font-mono text-[12.5px]">{part.slice(1, -1)}</code>;
    return <span key={k}>{withCitations(part, onJump, refs)}</span>;
  });
}

// Small, safe formatting for answers: paragraphs, "- " bullets, numbered lines, **bold**, `code`.
// Some models write citations as 【R1】 or 【R1†L5】, so those become [R1] first.
function Answer({ text, onJump, refs }) {
  const clean = text.replace(/【\s*([SR]\d+)[^】]*】/g, "[$1]");
  const blocks = [];
  for (const line of clean.split("\n")) {
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
    if (bullet) {
      const last = blocks.at(-1);
      if (last?.type === "list") last.items.push(bullet[1]);
      else blocks.push({ type: "list", items: [bullet[1]] });
    } else if (line.trim()) {
      blocks.push({ type: "p", text: line.trim() });
    }
  }
  return blocks.map((b, i) =>
    b.type === "list" ? (
      <ul key={i} className="my-2 list-disc space-y-1 pl-5 marker:text-accent">
        {b.items.map((it, j) => <li key={j}>{inline(it, onJump, refs, `${i}-${j}`)}</li>)}
      </ul>
    ) : (
      <p key={i} className="my-2 first:mt-0 last:mb-0">{inline(b.text, onJump, refs, i)}</p>
    )
  );
}

export default function AskMohit() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-ask", onOpen);
    return () => window.removeEventListener("open-ask", onOpen);
  }, []);
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const jump = (anchor) => {
    setOpen(false);
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
  };

  async function ask(question) {
    const q = question.trim();
    if (!q || busy) return;
    setInput("");
    setBusy(true);
    const history = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) {
        const msg = (await res.text()) || "Something went wrong. Please try again.";
        setMessages([...history, { role: "assistant", content: msg, error: true }]);
        return;
      }
      let refs = {};
      try {
        refs = Object.fromEntries(JSON.parse(decodeURIComponent(res.headers.get("x-sources") || "[]")).map((r) => [r.id, r]));
      } catch {}
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer, refs }]);
      }
      if (!answer.trim()) setMessages([...history, { role: "assistant", content: "No answer came back. Please try again.", error: true }]);
    } catch {
      setMessages([...history, { role: "assistant", content: "Couldn't reach the assistant. Check your connection and try again.", error: true }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ask-panel"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-mark bg-mark px-4 py-3 font-semibold text-[#18212b] shadow-lg shadow-black/30 transition-transform hover:-translate-y-0.5"
      >
        <span aria-hidden="true">✦</span> {open ? "Close" : "Ask Mohit"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="ask-panel"
            aria-label="Ask Mohit, an AI assistant about Mohit's work"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-40 flex max-h-[min(560px,75vh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
          >
            <header className="border-b border-line px-4 py-3">
              <p className="font-display text-lg font-semibold text-ink">Ask Mohit</p>
              <p className="text-[13px] leading-snug text-muted">
                An AI assistant that answers from this page and the code on my GitHub, and links every answer to its source.
              </p>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.length === 0 && (
                <div className="space-y-2">
                  <p className="text-[14px] text-muted">Try one of these:</p>
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="block w-full rounded-lg border border-line bg-raised px-3 py-2 text-left text-[14px] text-ink hover:border-mark"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <p key={i} className="ml-8 rounded-lg bg-raised px-3 py-2 text-[14.5px] text-ink">
                    {m.content}
                  </p>
                ) : (
                  <div key={i} className={`text-[14.5px] leading-relaxed ${m.error ? "text-muted italic" : "text-ink"}`}>
                    {m.content ? <Answer text={m.content} onJump={jump} refs={m.refs} /> : <span className="inline-block size-3 animate-spin rounded-full border-2 border-mark border-t-transparent" aria-label="Thinking" />}
                  </div>
                )
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2 border-t border-line p-3"
            >
              <label htmlFor="ask-input" className="sr-only">
                Your question
              </label>
              <input
                id="ask-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask about projects, skills, experience…"
                className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 py-2 text-[14.5px] text-ink placeholder:text-muted focus:border-mark focus:outline-none"
              />
              <button type="submit" disabled={busy || !input.trim()} className="btn btn-primary px-3 py-2 disabled:opacity-50">
                Ask
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
