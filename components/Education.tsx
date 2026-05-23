import { EDUCATION } from "./data";
import Timeline from "./Timeline";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              education
            </div>
            <h2>Education</h2>
          </div>
          <span className="meta">{EDUCATION.length} programmes</span>
        </div>

        <Timeline items={EDUCATION} />
      </div>
    </section>
  );
}
