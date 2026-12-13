"use client";

import { Command } from "cmdk";
import { useEffect, useState } from "react";
import { person, projects } from "../app/content";

// Ctrl/⌘+K: jump to a section, open a live demo or its code, or ask the assistant.
export default function Palette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  if (!open) return null;
  const go = (fn) => () => {
    setOpen(false);
    fn();
  };
  const jump = (id) => go(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  const visit = (url) => go(() => window.open(url, "_blank", "noopener"));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <Command label="Command menu" loop>
          <Command.Input autoFocus placeholder="Type a command or search…" />
          <Command.List>
            <Command.Empty>Nothing matches. Try “demo” or “email”.</Command.Empty>
            <Command.Group heading="Ask">
              <Command.Item onSelect={go(() => window.dispatchEvent(new Event("open-ask")))}>
                Ask Mohit’s AI assistant a question <kbd>AI</kbd>
              </Command.Item>
            </Command.Group>
            <Command.Group heading="Go to">
              <Command.Item onSelect={jump("top")}>Top</Command.Item>
              <Command.Item onSelect={jump("work")}>Projects</Command.Item>
              <Command.Item onSelect={jump("experience")}>Experience</Command.Item>
              <Command.Item onSelect={jump("skills")}>Skills</Command.Item>
              <Command.Item onSelect={jump("contact")}>Contact</Command.Item>
            </Command.Group>
            <Command.Group heading="Live demos">
              {projects.map((p) => (
                <Command.Item key={p.slug} value={`demo ${p.name}`} onSelect={visit(p.demo)}>
                  Open {p.name} <span className="text-[13px] text-muted">new tab</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Code and contact">
              {projects.map((p) => (
                <Command.Item key={p.slug} value={`code github ${p.name}`} onSelect={visit(p.code)}>
                  {p.name} on GitHub
                </Command.Item>
              ))}
              <Command.Item value="email mail contact" onSelect={go(() => (window.location.href = `mailto:${person.email}`))}>
                Email Mohit
              </Command.Item>
              <Command.Item value="linkedin profile" onSelect={visit(person.linkedin)}>
                LinkedIn
              </Command.Item>
              <Command.Item value="github profile" onSelect={visit(person.github)}>
                GitHub profile
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
