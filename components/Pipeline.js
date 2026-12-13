"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { pipelines } from "../app/content";

// The hero's one orchestrated moment: a real question typed in, each step of the system lighting up with
// what it actually did, then the checked answer. It cycles between PolicyLens and LoanDesk; visitors can
// switch themselves, and people who prefer reduced motion get the finished result straight away.
const TYPE_MS = 28;
const STEP_MS = 750;
const HOLD_MS = 4200;

export default function Pipeline() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [done, setDone] = useState(0); // steps finished
  const [answered, setAnswered] = useState(false);
  const [still, setStill] = useState(false);
  const timers = useRef([]);
  const p = pipelines[index];

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    if (still) {
      setTyped(p.question.length);
      setDone(p.steps.length);
      setAnswered(true);
      return;
    }
    setTyped(0);
    setDone(0);
    setAnswered(false);
    let t = 300;
    for (let i = 1; i <= p.question.length; i++) at((t += TYPE_MS), () => setTyped(i));
    t += 350;
    p.steps.forEach((_, i) => at((t += STEP_MS), () => setDone(i + 1)));
    at((t += 400), () => setAnswered(true));
    at(t + HOLD_MS, () => setIndex((n) => (n + 1) % pipelines.length));
    return () => timers.current.forEach(clearTimeout);
  }, [index, still, p]);

  return (
    <div className="relative rounded-xl border border-line bg-surface/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </div>
        <div className="flex gap-1 text-[13px]" role="tablist" aria-label="Example">
          {pipelines.map((x, i) => (
            <button
              key={x.project}
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`rounded px-2.5 py-1 font-medium transition-colors ${
                i === index ? "bg-raised text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {x.project}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-5 font-mono text-[13.5px] leading-relaxed" aria-live="polite">
        <p className="text-ink">
          <span className="select-none text-ok">{">"} </span>
          {p.question.slice(0, typed)}
          {typed < p.question.length && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-mark" />}
        </p>

        <ol className="space-y-2.5">
          {p.steps.map(([name, trace], i) => {
            const state = i < done ? "done" : i === done && typed === p.question.length && !answered ? "running" : "waiting";
            return (
              <li key={name} className="grid grid-cols-[1.25rem_1fr] gap-2">
                <span aria-hidden="true" className="pt-0.5">
                  {state === "done" ? (
                    <span className="text-ok">✓</span>
                  ) : state === "running" ? (
                    <span className="inline-block size-3 animate-spin rounded-full border-2 border-mark border-t-transparent" />
                  ) : (
                    <span className="text-line">○</span>
                  )}
                </span>
                <div>
                  <span className={state === "waiting" ? "text-muted" : "text-ink"}>{name}</span>
                  <motion.p
                    initial={false}
                    animate={{ opacity: state === "done" ? 1 : 0, y: state === "done" ? 0 : -3 }}
                    transition={{ duration: 0.25 }}
                    className="font-sans text-[13px] text-muted"
                    aria-hidden={state !== "done"}
                  >
                    {trace}
                  </motion.p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="min-h-[7.25rem] border-t border-line pt-4">
          <AnimatePresence mode="wait">
            {answered && (
              <motion.div key={p.project} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="font-display text-xl font-medium leading-snug text-ink">
                  {p.before}
                  <motion.mark
                    className="hl"
                    initial={still ? false : { backgroundSize: "0% 100%" }}
                    animate={{ backgroundSize: "100% 100%" }}
                    transition={{ duration: 0.6, ease: [0.6, 0, 0.3, 1] }}
                    style={{ backgroundRepeat: "no-repeat" }}
                  >
                    {p.fact}
                  </motion.mark>
                  {p.after}
                </p>
                <p className="mt-2 font-sans text-[13px] text-ok">✓ {p.source}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
