import { NAME, ROLE, LOCATION, EMAIL, PHONE, GITHUB_URL, LINKEDIN_URL } from "./data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              about
            </div>
            <h2>Who I am</h2>
          </div>
          <span className="meta">uditha-pathirana.dev</span>
        </div>

        <div className="about-grid">
          <div>
            <p>
              I&apos;m a full-stack developer based in Sri Lanka, building products end to end
              — from polished frontends to the APIs, databases, and pipelines behind them.
            </p>
            <p>
              My background is unusual: I started as a civil engineer, but discovered that
              automating design calculations had more leverage than doing them. That pivot led
              to four-plus years of professional software work, an ongoing MSc in CS, and a
              genuine obsession with shipping things that stay up.
            </p>
            <p className="dim">
              When I&apos;m not writing code I&apos;m usually reading about distributed systems,
              tinkering with my self-hosted homelab, or thinking about how to make the next
              deploy 10x less stressful.
            </p>
          </div>

          <div className="about-side">
            {[
              ["full name",   NAME],
              ["role",        ROLE],
              ["location",    LOCATION],
              ["email",       EMAIL],
              ["phone",       PHONE],
              ["github",      GITHUB_URL],
              ["linkedin",    LINKEDIN_URL],
              ["status",      "available for work"],
            ].map(([k, v]) => (
              <div key={k} className="row">
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
