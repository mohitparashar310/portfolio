"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { experience } from "../app/content";

// Each role is a record: the summary is always visible, and the details open on click (or Enter/Space).
// A real timeline, so the order and the connecting line carry meaning.
const highlights = [
  ["60% better forecasts", "90% less manual effort", "95% faster turnaround"],
  ["Hybrid search + RRF", "LLM query router", "Hindi speech-to-text"],
];

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="relative mt-10 space-y-4 border-l border-line pl-6 sm:pl-8">
      {experience.map((e, i) => {
        const isOpen = open === i;
        return (
          <li key={e.title} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-6 size-3 rounded-full border-2 sm:-left-[39px] ${
                isOpen ? "border-mark bg-mark" : "border-line bg-bg"
              }`}
            />
            <div className={`rounded-xl border bg-surface/80 transition-colors ${isOpen ? "border-mark/50" : "border-line"}`}>
              <button
                className="flex w-full flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-5 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>
                  <span className="block font-display text-xl font-semibold text-ink sm:text-2xl">{e.title}</span>
                  <span className="text-[15px] text-ok">{e.org}</span>
                </span>
                <span className="font-mono text-[13px] text-muted">
                  {e.when} <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </span>
              </button>
              <div className="flex flex-wrap gap-2 px-5 pb-4">
                {highlights[i]?.map((h) => (
                  <span key={h} className="rounded-full border border-line bg-raised px-3 py-1 text-[13px] text-ink">
                    {h}
                  </span>
                ))}
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden px-5"
                  >
                    {e.points.map((pt) => (
                      <li key={pt} className="relative mb-3 pl-5 text-[15.5px] text-muted last:mb-5">
                        <span aria-hidden="true" className="absolute left-0 text-accent">
                          ▸
                        </span>
                        {pt}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
