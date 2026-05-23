import { CAREER } from "./data";
import Timeline from "./Timeline";

export default function Career() {
  return (
    <section id="career" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              career
            </div>
            <h2>Experience</h2>
          </div>
          <span className="meta">{CAREER.length} roles</span>
        </div>

        <Timeline items={CAREER} />
      </div>
    </section>
  );
}
