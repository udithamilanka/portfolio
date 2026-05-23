import { useTypewriter, RenderedLine } from "./hooks";
import { SCRIPT, NAME, ROLE, LOCATION, EMAIL, GITHUB_URL, LINKEDIN_URL } from "./data";

// ---- Terminal ---------------------------------------------------------------

function StatusLine() {
  return (
    <div className="term-line">
      <span className="out">
        <span className="key">uptime</span>
        {"  "}
        <span className="val">4+ yrs</span>
        {"   "}
        <span className="key">env</span>
        {"     "}
        <span className="val">production</span>
        {"   "}
        <span className="key">status</span>
        {"  "}
        <span style={{ color: "var(--accent)" }}>available</span>
      </span>
    </div>
  );
}

function Terminal() {
  const lines = useTypewriter(SCRIPT);

  return (
    <div className="term">
      <div className="term-head">
        <div className="term-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="term-title">uditha@dev — zsh</span>
        <div className="term-tabs">
          <span className="term-tab active">zsh</span>
          <span className="term-tab">ssh prod</span>
        </div>
      </div>
      <div className="term-body">
        {(lines as RenderedLine[]).map((s, i) => {
          if (s.type === "cmd") {
            return (
              <div key={i} className="term-line">
                <span className="prompt">❯</span>
                <span className="path">~/dev</span>
                <span className="cmd">{" "}{s.text}</span>
                {i === lines.length - 1 && (
                  <span className="term-blink" />
                )}
              </div>
            );
          }
          if (s.type === "status") {
            return <StatusLine key={i} />;
          }
          if (s.type === "blink") {
            return (
              <div key={i} className="term-line">
                <span className="prompt">❯</span>
                <span className="path">~/dev</span>
                <span>{" "}</span>
                <span className="term-blink" />
              </div>
            );
          }
          if (s.type === "out") {
            return (
              <div key={i} className="term-line">
                <span className={`out ${s.cls ?? ""}`}>{s.text}</span>
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}

// ---- Identity Card ----------------------------------------------------------

function IdentityCard() {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        background: "var(--surface)",
        padding: "clamp(24px, 4vw, 36px)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
      }}
    >
      <div
        style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: 600,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: "20px",
          fontFamily: "var(--font-sans)",
        }}
      >
        {NAME}
      </div>
      <div style={{ color: "var(--fg-muted)", marginBottom: "20px", fontSize: "14px" }}>
        {ROLE}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {[
          ["location", LOCATION],
          ["email",    EMAIL],
          ["github",   "github.com/udithamilanka"],
          ["status",   "open to opportunities"],
        ].map(([k, v]) => (
          <div
            key={k}
            style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px dashed var(--border)" }}
          >
            <span style={{ color: "var(--fg-muted)" }}>{k}</span>
            <span style={{ color: k === "status" ? "var(--accent)" : "var(--fg)", fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Hero -------------------------------------------------------------------

interface HeroProps {
  heroVariant: string;
  accent: string;
}

export default function Hero({ heroVariant }: HeroProps) {
// export default function Hero({ heroVariant, accent }: HeroProps) {
  return (
    <section className="hero section">
      <div className="wrap">
        <div className="hero-grid">
          {/* Left column */}
          <div>
            <div className="status-pill">
              <span className="pulse" />
              <span>Open to new opportunities</span>
            </div>

            <h1>
              Full-Stack
              <br />
              <span className="accent">Developer</span>
              <span className="cursor" />
            </h1>

            <p className="lede">
              I ship products end to end — <em>Next.js frontends</em>,{" "}
              <em>Laravel APIs</em>, <em>WordPress + WooCommerce</em> platforms,
              and the <em>DevOps pipelines</em> that keep them running.
            </p>

            <div className="hero-meta">
              <span><b>4+</b> yrs experience</span>
              <span><b>30+</b> projects shipped</span>
              <span><b>99.99%</b> uptime SLA</span>
              <span><b>{LOCATION}</b></span>
            </div>

            <div className="btn-row">
              <a
                className="btn primary"
                href={`mailto:${EMAIL}`}
              >
                Get in touch
                <span className="arrow">→</span>
              </a>
              <a
                className="btn"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
                <span className="arrow">↓</span>
              </a>
              <a
                className="btn"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right column */}
          <div>
            {heroVariant === "card" ? <IdentityCard /> : <Terminal />}
          </div>
        </div>
      </div>
    </section>
  );
}
