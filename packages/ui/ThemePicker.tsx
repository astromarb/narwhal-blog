"use client";

import { useEffect, useRef, useState } from "react";
import { themes } from "./sites";

function saveTheme(theme: string) {
  try {
    const domain = /(^|\.)marvinlopezacevedo\.com$/.test(location.hostname)
      ? "; Domain=marvinlopezacevedo.com; Secure" : "";
    document.cookie = "marvinTheme=" + theme + "; Path=/; Max-Age=31536000; SameSite=Lax" + domain;
    localStorage.setItem("marvinTheme", theme);
  } catch { /* Storage is optional. */ }
}

export default function ThemePicker() {
  const [active, setActive] = useState<string>(themes[0]);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => setActive(document.documentElement.dataset.palette || themes[0]);
    const frame = requestAnimationFrame(sync);
    function dismiss(event: Event) {
      if (event.target instanceof Node && !wrap.current?.contains(event.target)) setOpen(false);
    }
    window.addEventListener("pageshow", sync);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(theme: (typeof themes)[number]) {
    document.documentElement.setAttribute("data-palette", theme);
    saveTheme(theme);
    close();
  }

  return (
    <div className="theme-picker" ref={wrap} onKeyDown={event => {
      if (event.key === "Escape" && open) close();
    }}>
      <button type="button" ref={trigger} aria-label={"Choose theme: " + active}
        title="Choose theme" aria-expanded={open} aria-controls="theme-options"
        onClick={() => setOpen(!open)}>
        <span className="theme-sample" aria-hidden />
      </button>
      <div id="theme-options" hidden={!open} role="group" aria-label="Theme" data-lenis-prevent>
        <strong>Theme</strong>
        {themes.map(id => (
          <button type="button" key={id} aria-pressed={active === id} onClick={() => choose(id)}>
            <span className="swatch theme-sample" data-palette={id} aria-hidden />
            {id}
            {active === id && <span aria-hidden>&#10003;</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
