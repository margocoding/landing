"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/data/navigation";
import { track } from "@/lib/analytics";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className="header">
      <div className="container header__in">
        <Link href="/" className="logo" aria-label="Danil Bashirov — на главную">
          Danil<span> Bashirov</span>
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/#form" className="btn btn--primary header__cta" onClick={() => track("cta_click")}>
          Обсудить проект
        </Link>
        <ThemeSwitcher />
        <button
          type="button"
          className="icon-btn burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-menu" className="mobile-menu" data-open={open} aria-label="Мобильная навигация" hidden={undefined}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} tabIndex={open ? 0 : -1}>
            {n.label}
          </Link>
        ))}
        <Link href="/#form" className="btn btn--primary" tabIndex={open ? 0 : -1} onClick={() => track("cta_click")}>
          Обсудить проект
        </Link>
      </nav>
    </header>
  );
}
