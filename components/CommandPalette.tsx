import { useState, useEffect, useRef } from "react";
import { NAV, ACCENTS } from "./data";

interface TweakState {
  theme: string;
  accent: string;
  font: string;
  density: string;
  hero: string;
  anim: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  tweaks: TweakState;
  setTweak: (key: string, val: string) => void;
}

interface CmdItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  action: () => void;
  glyph?: string;
// }export default function CommandPalette({ open, onClose, tweaks, setTweak }: CommandPaletteProps) {
}export default function CommandPalette({ open, onClose, setTweak }: CommandPaletteProps) {

  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Build command list
  const commands: CmdItem[] = [
    // Navigation
    ...NAV.map((n) => ({
      id: `nav-${n.id}`,
      label: `Go to ${n.label}`,
      group: "navigate",
      glyph: "→",
      action: () => {
        document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    })),
    // Theme
    {
      id: "theme-dark",
      label: "Theme: Dark",
      group: "appearance",
      glyph: "◐",
      action: () => { setTweak("theme", "dark"); onClose(); },
    },
    {
      id: "theme-light",
      label: "Theme: Light",
      group: "appearance",
      glyph: "◑",
      action: () => { setTweak("theme", "light"); onClose(); },
    },
    // Accents
    ...ACCENTS.map((a) => ({
      id: `accent-${a}`,
      label: `Accent: ${a}`,
      group: "appearance",
      glyph: "●",
      action: () => { setTweak("accent", a); onClose(); },
    })),
    // Font
    {
      id: "font-sans",
      label: "Font: Sans",
      group: "appearance",
      glyph: "A",
      action: () => { setTweak("font", "sans"); onClose(); },
    },
    {
      id: "font-mono",
      label: "Font: Mono",
      group: "appearance",
      glyph: "A",
      action: () => { setTweak("font", "mono"); onClose(); },
    },
    // Hero variant
    {
      id: "hero-terminal",
      label: "Hero: Terminal",
      group: "layout",
      glyph: ">_",
      action: () => { setTweak("hero", "terminal"); onClose(); },
    },
    {
      id: "hero-card",
      label: "Hero: Identity Card",
      group: "layout",
      glyph: "□",
      action: () => { setTweak("hero", "card"); onClose(); },
    },
    // Links
    {
      id: "open-github",
      label: "Open GitHub",
      group: "links",
      glyph: "↗",
      action: () => { window.open("https://github.com/udithamilanka", "_blank"); onClose(); },
    },
    {
      id: "open-linkedin",
      label: "Open LinkedIn",
      group: "links",
      glyph: "↗",
      action: () => { window.open("https://linkedin.com/in/uditha-milanka-pathirana/", "_blank"); onClose(); },
    },
    {
      id: "open-resume",
      label: "Download Resume",
      group: "links",
      glyph: "↓",
      action: () => { window.open("/resume.pdf", "_blank"); onClose(); },
    },
  ];

  const filtered = query.trim()
    ? commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        c.group.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  // Group filtered items
  const groups = filtered.reduce<Record<string, CmdItem[]>>((acc, cmd) => {
    if (!acc[cmd.group]) acc[cmd.group] = [];
    acc[cmd.group].push(cmd);
    return acc;
  }, {});

  const flat = Object.values(groups).flat();

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((i) => Math.min(i + 1, flat.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        flat[idx]?.action();
      } else if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [open, flat, idx, onClose]);

  if (!open) return null;

  let globalIdx = 0;

  return (
    <div className="cmdk-back" onClick={onClose}>
      <div className="cmdk" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIdx(0); }}
          placeholder="Search commands..."
        />
        <div style={{ maxHeight: "340px", overflowY: "auto" }}>
          {Object.entries(groups).map(([group, items]) => (
            <div key={group}>
              <div className="cmdk-group-label">{group}</div>
              {items.map((item) => {
                const isActive = globalIdx === idx;
                globalIdx++;
                return (
                  <div
                    key={item.id}
                    className={`cmdk-item ${isActive ? "active" : ""}`}
                    onClick={item.action}
                    onMouseEnter={() => setIdx(flat.indexOf(item))}
                  >
                    <span className="gly">{item.glyph}</span>
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: "20px 18px", color: "var(--fg-muted)", fontFamily: "var(--font-mono)", fontSize: "13px" }}>
              No results for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
        <div className="cmdk-hint">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
