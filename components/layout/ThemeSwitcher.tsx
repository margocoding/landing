"use client";

import { useEffect, useRef, useState } from "react";

export const THEMES = [
  { id: "light", label: "Светлая", swatch: ["#f5f4f0", "#2f5fd0"] },
  { id: "sand", label: "Песок", swatch: ["#efe6d8", "#a8552d"] },
  { id: "dark", label: "Графит", swatch: ["#111214", "#7b9cf0"] },
  { id: "midnight", label: "Полночь", swatch: ["#0b1220", "#5cc2b0"] },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<ThemeId>("light");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = document.documentElement.dataset.theme as ThemeId | undefined;
    if (t && THEMES.some((x) => x.id === t)) setCurrent(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const choose = (id: ThemeId) => {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem("theme", id);
    } catch {}
    setCurrent(id);
    setOpen(false);
  };

  return (
    <div className="theme" ref={root}>
      <button
        type="button"
        className="icon-btn"
        aria-label="Выбрать тему оформления"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v18" />
          <path d="M12 3a9 9 0 0 1 0 18" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <div className="theme__menu" data-open={open} role="group" aria-label="Тема оформления">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            className="theme__opt"
            aria-pressed={current === t.id}
            tabIndex={open ? 0 : -1}
            onClick={() => choose(t.id)}
          >
            <span className="theme__sw" style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 50%, ${t.swatch[1]} 50%)` }} aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
