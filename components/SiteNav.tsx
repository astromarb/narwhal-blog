"use client";

import { useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSearch } from "@/components/SearchProvider";
import Header from "../packages/ui/Header";

function NavSearch({ onHome }: { onHome: boolean }) {
  const { setQuery } = useSearch();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function toggle() {
    setOpen((v) => {
      if (!v) requestAnimationFrame(() => inputRef.current?.focus());
      else { setValue(""); setQuery(""); }
      return !v;
    });
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
    if (onHome) setQuery(e.target.value);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") { setValue(""); setQuery(""); setOpen(false); }
    if (e.key === "Enter" && !onHome) {
      setQuery(value);
      router.push(`/?q=${encodeURIComponent(value)}`);
    }
  }

  return (
    <div className={`nav-search${open ? " nav-search--open" : ""}`}>
      <button
        type="button"
        className="nav-search__btn"
        onClick={toggle}
        aria-label={open ? "Close search" : "Search posts"}
        aria-expanded={open}
      >
        {open ? "✕" : "⌕"}
      </button>
      <div className="nav-search__field" aria-hidden={!open}>
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="search…"
          aria-label="Search posts"
          tabIndex={open ? 0 : -1}
        />
      </div>
    </div>
  );
}

export default function SiteNav() {
  const pathname = usePathname();
  return <Header site="blog"><NavSearch onHome={pathname === "/"} /></Header>;
}
