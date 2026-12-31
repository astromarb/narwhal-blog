"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import FieldModeToggle from "./FieldModeToggle";
import ThemePicker from "./ThemePicker";
import { sites } from "./sites";

const sections = ["home", "about", "work", "gallery", "contact"];

type Props = {
  site: keyof typeof sites;
  children?: ReactNode;
  onNavigate?: () => void;
};

export default function Header({ site, children, onNavigate }: Props) {
  const pathname = usePathname();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const home = site === "main" && pathname === "/";

  useEffect(() => {
    if (!home) return;
    const sync = () => {
      const id = document.body.dataset.activeSection;
      if (id) setActive(id === "footer" ? "contact" : id);
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-active-section"] });
    sync();
    return () => observer.disconnect();
  }, [home]);

  const main = site === "main" ? "" : sites.main;
  const links = [
    ...sections.map((label) => ({
      label,
      href: home ? "#" + label : main + "/#" + label,
      current: home ? active === label : site === "main" && pathname === "/" + label,
    })),
    { label: "CV", href: main + "/resume", current: site === "main" && pathname === "/resume" },
    { label: "blog", href: site === "blog" ? "/" : sites.blog, current: site === "blog" && pathname !== "/archive" },
    ...(site === "blog" ? [{ label: "archive", href: "/archive", current: pathname === "/archive" }] : []),
    { label: "lab", href: site === "lab" ? "/" : sites.lab, current: site === "lab" },
  ];

  return (
    <header className="site-nav" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onClick={(event) => {
      if (event.target instanceof Element && event.target.closest(".nav-search, .field-mode-btn, .theme-picker")) setOpen(false);
    }}>
      <a className="brand" href={home ? "#home" : main + "/"} onClick={() => setOpen(false)}>
        <span className="mark" aria-hidden="true">M</span>
        <span>Marvin A. Lopez Acevedo</span>
      </a>
      <button ref={menu} type="button" className="nav-menu" aria-controls="site-links"
        aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      <nav className="tabs" id="site-links" data-open={open} aria-label="Primary navigation">
        {links.map(({ label, href, current }) => (
          <a key={label} href={href}
            aria-current={current ? (home ? "location" : "page") : undefined}
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}>
            {label}
          </a>
        ))}
      </nav>
      {children}
      <ThemePicker />
      <FieldModeToggle />
    </header>
  );
}
