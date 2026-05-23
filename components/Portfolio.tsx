'use client';

import { useState, useEffect } from "react";
import { TWEAK_DEFAULTS, NAV } from "./data";
import { useActiveSection, useCmdK } from "./hooks";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Stack from "./Stack";
import DevOpsLab from "./DevOpsLab";
import Experiments from "./Experiments";
import Career from "./Career";
import Education from "./Education";
import Contact from "./Contact";
import CommandPalette from "./CommandPalette";

type Tweaks = typeof TWEAK_DEFAULTS;

export default function Portfolio() {
  const [t, setT] = useState<Tweaks>(TWEAK_DEFAULTS);
  const [cmdOpen, setCmdOpen] = useState(false);

  const setTweak = (key: string | Record<string, unknown>, val?: unknown) => {
    const edits =
      typeof key === "object"
        ? (key as Record<string, unknown>)
        : { [key]: val };
    setT((prev) => ({ ...prev, ...edits }));
  };

  const sectionIds = NAV.map((n) => n.id);
  const active = useActiveSection(sectionIds);

  useCmdK(cmdOpen, setCmdOpen);

  // Apply theme, accent, font, density to document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", t.theme);
    root.setAttribute("data-font", t.font);
    root.setAttribute("data-density", t.density);
    root.style.setProperty("--accent", hexToOklch(t.accent));
    root.style.setProperty("--accent-raw", t.accent);
  }, [t.theme, t.font, t.density, t.accent]);

  const toggleTheme = () =>
    setTweak("theme", t.theme === "dark" ? "light" : "dark");

  return (
    <>
      <Nav
        active={active}
        theme={t.theme}
        onThemeToggle={toggleTheme}
        onCmdK={() => setCmdOpen(true)}
      />

      <main>
        <Hero heroVariant={t.hero} accent={t.accent} />
        <About />
        <Stack />
        <DevOpsLab />
        <Experiments />
        <Career />
        <Education />
        <Contact />
      </main>

      <footer>
        <span>© 2025 Uditha Milanka Pathirana</span>
        <span style={{ display: "flex", gap: "20px" }}>
          <a href="https://github.com/udithamilanka" target="_blank" rel="noopener noreferrer">github</a>
          <a href="https://linkedin.com/in/uditha-milanka-pathirana/" target="_blank" rel="noopener noreferrer">linkedin</a>
          <a href="mailto:umppathirana@gmail.com">email</a>
        </span>
      </footer>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        tweaks={t}
        setTweak={(key: string, val: string) => setTweak(key, val)}
      />
    </>
  );
}

// Minimal hex → oklch approximation for accent CSS variable overriding
// We convert hex to a CSS color string. Since the CSS uses color-mix with oklch
// internally, we just set the raw hex as the accent variable and let the browser handle it.
function hexToOklch(hex: string): string {
  // Return hex directly; browser supports hex in color-mix
  return hex;
}
