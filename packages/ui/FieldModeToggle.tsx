"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "marvinFieldMode";

export default function FieldModeToggle() {
  const [mode, setMode] = useState<"day" | "night">("day");
  const btnRef = useRef<HTMLButtonElement>(null);

  // Sync React state with the attribute already set by the boot script
  useEffect(() => {
    const initial = document.documentElement.dataset.fieldMode;
    const frame = requestAnimationFrame(() => setMode(initial === "night" ? "night" : "day"));
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const next = mode === "day" ? "night" : "day";
    const el   = document.documentElement;
    if (el.classList.contains("field-mode-anim")) return;
    const apply = () => {
      el.dataset.fieldMode = next;
      const domain = /(^|\.)marvinlopezacevedo\.com$/.test(location.hostname)
        ? "; Domain=marvinlopezacevedo.com; Secure" : "";
      document.cookie = STORAGE_KEY + "=" + next + "; Path=/; Max-Age=31536000; SameSite=Lax" + domain;
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* Private browsing */ }
      setMode(next);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const rect = btnRef.current?.getBoundingClientRect();

    // Capture OLD paper color now (before tokens change) — this is the eclipse fill
    const oldPaper = getComputedStyle(el).getPropertyValue("--paper").trim()
      || (mode === "day" ? "#f5f5f2" : "#0f0e0c");

    el.style.setProperty("--fmx", `${rect ? rect.left + rect.width  / 2 : window.innerWidth  / 2}px`);
    el.style.setProperty("--fmy", `${rect ? rect.top  + rect.height / 2 : window.innerHeight / 2}px`);
    el.style.setProperty("--fme", oldPaper); // eclipse fill = old theme's paper

    // Start the wipe animation (uses old paper color captured above)
    el.classList.add("field-mode-anim");

    // Change tokens at the eclipse peak (~42% of 960ms) — content switches
    // while the expanding circle fully covers the screen
    setTimeout(apply, 403);

    // Remove animation class after completion
    setTimeout(() => el.classList.remove("field-mode-anim"), 1010);
  };

  return (
    <button
      ref={btnRef}
      onClick={toggle}
      className="field-mode-btn"
      aria-label={mode === "day" ? "Switch to night mode" : "Switch to day mode"}
      title={mode === "day" ? "Night mode" : "Day mode"}
    >
      {mode === "day" ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1"  x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22"  y1="4.22"  x2="5.64"  y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1"  y1="12" x2="3"  y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22"  y1="19.78" x2="5.64"  y2="18.36" />
          <line x1="18.36" y1="5.64"  x2="19.78" y2="4.22" />
        </svg>
      )}
    </button>
  );
}
