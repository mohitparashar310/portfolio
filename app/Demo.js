"use client";

import { useEffect, useRef, useState } from "react";

// A looping screen recording. It plays only while on screen, and never on its own for people who
// asked their system for reduced motion: they get the still image and a play button instead.
export default function Demo({ src, poster, label }) {
  const ref = useRef(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    const video = ref.current;
    if (!video || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause()),
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="demo"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={still}
      aria-label={label}
    />
  );
}
