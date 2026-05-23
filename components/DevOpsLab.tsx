import { useMemo } from "react";

// ---- Pipeline ---------------------------------------------------------------

interface Stage {
  name: string;
  status: "success" | "running" | "queued" | "failed";
  time: string;
  branch?: string;
}

const STAGES: Stage[] = [
  { name: "build",   status: "success", time: "1m 12s" },
  { name: "test",    status: "success", time: "3m 44s" },
  { name: "staging", status: "running", time: "0m 28s" },
  { name: "uat",     status: "queued",  time: "—" },
  { name: "prod",    status: "queued",  time: "—" },
];

function Pipeline() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h3>CI/CD Pipeline</h3>
        <div className="actions">
          <span className="tag ok">● passing</span>
          <span className="tag info">main</span>
        </div>
      </div>
      <div className="pipeline">
        <div className="pipeline-row">
          {STAGES.map((stage, i) => (
            <div key={stage.name} style={{ display: "contents" }}>
              <div className={`stage ${stage.status}`}>
                <div className="stage-name">
                  <b>{stage.name}</b>
                  <span className="icn" />
                </div>
                <div className="stage-meta">
                  <span>{stage.status}</span>
                  <span>{stage.time}</span>
                </div>
                <div className="bar">
                  <i />
                </div>
              </div>
              {i < STAGES.length - 1 && (
                <div className="stage-arrow">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="pipeline-meta">
        <span><b>trigger</b> push to main</span>
        <span><b>deploy target</b> production</span>
        <span><b>time saved</b> ~90% vs manual</span>
        <span><b>environments</b> dev → qa → uat → prod</span>
      </div>
    </div>
  );
}

// ---- StatusBoard ------------------------------------------------------------

function rand(min: number, max: number, seed: number): number {
  const x = Math.sin(seed) * 10000;
  return Math.floor(((x - Math.floor(x)) * (max - min + 1)) + min);
}

function StatusBoard() {
  const sparkBars = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => rand(4, 18, i + 1));
  }, []);

  return (
    <div className="panel">
      <div className="panel-head">
        <h3>Status Board</h3>
        <span className="tag ok">all systems operational</span>
      </div>
      <div className="metrics">
        <div className="metric">
          <span className="k">uptime (30d)</span>
          <span className="v accent">99.99%</span>
        </div>
        <div className="metric">
          <span className="k">sites monitored</span>
          <span className="v">45+</span>
        </div>
        <div className="metric">
          <span className="k">avg response</span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div className="spark">
              {sparkBars.map((h, i) => (
                <i key={i} style={{ height: `${h}px` }} />
              ))}
            </div>
            <span className="v">142ms</span>
          </div>
        </div>
        <div className="metric">
          <span className="k">disk alerts</span>
          <span className="v accent">0 active</span>
        </div>
        <div className="metric">
          <span className="k">deployments (week)</span>
          <span className="v">12</span>
        </div>
        <div className="metric">
          <span className="k">last incident</span>
          <span className="v">none in 180d+</span>
        </div>
      </div>
    </div>
  );
}

// ---- Regions ----------------------------------------------------------------

interface Region {
  code: string;
  name: string;
  lat: string;
}

const REGIONS: Region[] = [
  { code: "AS-LK", name: "Colombo",   lat: "8ms" },
  { code: "AP-SG", name: "Singapore", lat: "24ms" },
  { code: "EU-DE", name: "Frankfurt", lat: "142ms" },
  { code: "US-VA", name: "Virginia",  lat: "198ms" },
];

function Regions() {
  return (
    <div className="panel">
      <div className="panel-head">
        <h3>Regions</h3>
        <span className="tag ok">operational</span>
      </div>
      <div className="regions">
        {REGIONS.map((r) => (
          <div key={r.code} className="region">
            <div>
              <b>{r.code}</b>
              <div style={{ color: "var(--fg-muted)", fontSize: "11px" }}>{r.name}</div>
            </div>
            <span className="lat">{r.lat}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- DevOpsLab --------------------------------------------------------------

export default function DevOpsLab() {
  return (
    <section id="lab" className="section">
      <div className="wrap">
        <div className="section-h">
          <div>
            <div className="eyebrow">
              <span className="dot" />
              devops
            </div>
            <h2>DevOps Lab</h2>
          </div>
          <span className="meta">infrastructure &amp; pipelines</span>
        </div>

        <div className="lab-grid">
          <Pipeline />
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <StatusBoard />
            <Regions />
          </div>
        </div>
      </div>
    </section>
  );
}
