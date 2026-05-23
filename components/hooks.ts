import { useState, useEffect } from "react";

export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0, rootMargin: "-60px 0px -55% 0px" }
      );

      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}

export function useCmdK(open: boolean, setOpen: (v: boolean) => void): void {
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [open, setOpen]);
}

export interface RenderedLine {
  type: string;
  text: string;
  cls?: string;
  done?: boolean;
}

export function useTypewriter(
  lines: Array<{ type: string; text?: string; cls?: string }>,
  speed = 38,
  lineDelay = 320
): RenderedLine[] {
  const [rendered, setRendered] = useState<RenderedLine[]>([]);

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const step = () => {
      if (lineIdx >= lines.length) return;

      const line = lines[lineIdx];

      if (line.type === "cmd") {
        const target = line.text ?? "";
        if (charIdx <= target.length) {
          const snap = charIdx;
          charIdx++;
          setRendered((prev) => {
            const copy = [...prev];
            copy[lineIdx] = { type: "cmd", text: target.slice(0, snap) };
            return copy;
          });
          timeout = setTimeout(step, speed);
        } else {
          charIdx = 0;
          lineIdx++;
          timeout = setTimeout(step, lineDelay);
        }
      } else {
        const idx = lineIdx;
        lineIdx++;
        setRendered((prev) => {
          const copy = [...prev];
          copy[idx] = {
            type: line.type,
            text: line.text ?? "",
            cls: line.cls,
            done: true,
          };
          return copy;
        });
        timeout = setTimeout(step, lineDelay * 0.7);
      }
    };

    timeout = setTimeout(step, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return rendered;
}
