import { CareerItem } from "./data";

interface TimelineProps {
  items: CareerItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="tl">
      {items.map((item, i) => (
        <div key={i} className={`tl-item ${item.dim ? "dim" : ""}`}>
          <div className="tl-when">{item.when}</div>
          <div className="tl-role">
            {item.role}{" "}
            <span className="at">{item.org}</span>
          </div>
          <div className="tl-desc">{item.desc}</div>
          {item.stack.length > 0 && (
            <div className="tl-stack">
              {item.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
