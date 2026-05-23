import { STACK } from "./data";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              stack
            </div>
            <h2>Technologies</h2>
          </div>
          <span className="meta">what I build with</span>
        </div>

        <div className="stack-grid">
          {STACK.map((card) => (
            <div key={card.num} className="stack-card">
              <h3>
                <span className="num">{card.num}</span>
                {card.title}
              </h3>
              <ul>
                {card.items.map(([name, primary]) => (
                  <li key={name} className={primary ? "primary" : ""}>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
