'use client';

import { useState, useEffect } from "react";
import { NAV, NAME } from "./data";

interface NavProps {
  active: string;
  theme: string;
  onThemeToggle: () => void;
  onCmdK: () => void;
}

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export default function Nav({ active, theme, onThemeToggle, onCmdK }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll and close on page scroll when menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onScroll = () => setMobileOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true, once: true });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <div className="nav-wrapper">
      <nav className="nav">
        <div className="brand">
          <div className="logo">U</div>
          <span className="brand-name">{NAME}</span>
        </div>

        <div className="nav-links">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={active === item.id ? { color: "var(--fg)" } : undefined}
            >
              <span className="slash">/</span>
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-right">
          <button className="cmdk-btn" onClick={onCmdK} aria-label="Open command palette">
            <span>⌘K</span>
            <span className="kbd">cmd+k</span>
          </button>
          <button className="icon-btn" onClick={onThemeToggle} aria-label="Toggle theme">
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <button
            className="icon-btn nav-burger"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-nav" role="dialog" aria-modal="true" aria-label="Site navigation">
          {/* Search row */}
          <div className="mobile-nav-search-wrap">
            <button
              className="mobile-nav-search"
              onClick={() => { close(); onCmdK(); }}
              aria-label="Open command palette"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span className="mns-placeholder">Search…</span>
              <span className="kbd">cmd+k</span>
            </button>
          </div>

          {/* Nav links */}
          <div className="mobile-nav-list">
            {NAV.map((item, i) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-nav-item${isActive ? " is-active" : ""}`}
                  onClick={close}
                >
                  <span className="mni-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mni-slash">/</span>
                  <span className="mni-label">{item.label}</span>
                  {isActive && <span className="mni-dot" />}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
