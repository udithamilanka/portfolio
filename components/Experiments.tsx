import { EXPERIMENTS } from "./data";

export default function Experiments() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              work
            </div>
            <h2>Projects &amp; Experiments</h2>
          </div>
          <span className="meta">{EXPERIMENTS.length} shipped</span>
        </div>

        <div className="exp-grid">
          {EXPERIMENTS.map((exp) => (
            <div key={exp.name} className="exp-card">
              <div className="thumb">
                <span>{exp.kind}</span>
                <span className="glyph">{exp.glyph}</span>
              </div>
              <div className="body">
                <div className="row1">
                  <span>{exp.kind}</span>
                  <span>{exp.year}</span>
                </div>
                <h3>{exp.name}</h3>
                <p>{exp.desc}</p>
                <div className="tags">
                  {exp.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
