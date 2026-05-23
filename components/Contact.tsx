import { EMAIL, PHONE, GITHUB_URL, LINKEDIN_URL, LOCATION } from "./data";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact">
          <div>
            <div className="eyebrow" style={{ marginBottom: "16px" }}>
              <span className="dot" />
              contact
            </div>
            <h2>
              Let&apos;s build
              <br />
              something
            </h2>
            <p>
              I&apos;m open to full-time roles, contract work, and interesting
              collaborations. Drop me an email or find me on the links below.
            </p>
            <div className="cta-row">
              <a className="btn primary" href={`mailto:${EMAIL}`}>
                Send email
                <span className="arrow">→</span>
              </a>
              <a
                className="btn"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="contact-side">
            {[
              ["email",    EMAIL],
              ["phone",    PHONE],
              ["location", LOCATION],
              ["github",   "github.com/udithamilanka"],
              ["linkedin", "linkedin.com/in/uditha-milanka-pathirana"],
              ["status",   "open to opportunities"],
            ].map(([k, v]) => (
              <div key={k} className="row">
                <span>{k}</span>
                <span
                  style={{
                    color: k === "status" ? "var(--accent)" : "var(--fg)",
                    fontWeight: 500,
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
