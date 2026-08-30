"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function getInitialTheme(): boolean {
  // Runs only on the client. The inline script in layout.tsx has already
  // set data-theme="light" if needed, so we read from the DOM — not from
  // localStorage — to guarantee server/client parity on first render.
  if (typeof window === "undefined") return true; // server: always dark
  return document.documentElement.getAttribute("data-theme") !== "light";
}

export default function Nav() {
  const [isDark, setIsDark] = useState(true); // server default: dark

  useEffect(() => {
    // Sync state with what the inline script already applied to the DOM.
    setIsDark(getInitialTheme());
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    if (next) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "var(--nav-bg)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 h-13 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-200"
        >
          ZAM / DEV
        </Link>

        <div className="flex items-center gap-7">
          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-7" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] tracking-widest uppercase text-[var(--fg-dimmer)] hover:text-[var(--fg)] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile nav */}
          <nav className="flex sm:hidden items-center gap-5" aria-label="Main navigation">
            <a href="#projects" className="font-mono text-[11px] tracking-widest uppercase text-[var(--fg-dimmer)] hover:text-[var(--fg)] transition-colors">
              Work
            </a>
            <a href="#contact" className="font-mono text-[11px] tracking-widest uppercase text-[var(--fg-dimmer)] hover:text-[var(--fg)] transition-colors">
              Contact
            </a>
          </nav>

          {/* Theme toggle — suppressHydrationWarning because aria-label and
              icon differ between server (always dark) and client (reads DOM).
              The visual flicker window is ~0ms since the inline script in
              layout.tsx sets data-theme before paint. */}
          <button
            onClick={toggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            suppressHydrationWarning
            className="flex items-center justify-center w-7 h-7 rounded transition-colors duration-200 text-[var(--fg-dimmer)] hover:text-[var(--fg)]"
            style={{ background: "transparent", border: "none", cursor: "pointer" }}
          >
            <span suppressHydrationWarning>
              {isDark ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
