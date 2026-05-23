export const NAME = "Uditha Pathirana";
export const FULL_NAME = "Uditha Milanka Pathirana";
export const ROLE = "Full-Stack Developer";
export const LOCATION = "Pannipitiya, Sri Lanka";
export const EMAIL = "umppathirana@gmail.com";
export const PHONE = "+94 77 55 777 31";
export const HANDLE = "umppathirana";
export const GITHUB_URL = "https://github.com/udithamilanka";
export const LINKEDIN_URL = "https://www.linkedin.com/in/uditha-milanka-pathirana";

export interface NavItem {
  id: string;
  label: string;
}

export const NAV: NavItem[] = [
  { id: "about",     label: "about" },
  { id: "stack",     label: "stack" },
  { id: "lab",       label: "devops" },
  { id: "work",      label: "work" },
  { id: "career",    label: "career" },
  { id: "education", label: "education" },
  { id: "contact",   label: "contact" },
];

export interface StackCard {
  num: string;
  title: string;
  items: [string, boolean][];
}

export const STACK: StackCard[] = [
  { num: "01", title: "frontend",         items: [["Next.js", true], ["React", true], ["TypeScript", true], ["Gatsby", false], ["JavaScript", false], ["SSR / SSG", false], ["HTML5", false], ["CSS3", false]] },
  { num: "02", title: "backend",          items: [["Node.js", true], ["NestJS", false], ["Express.js", false], ["Laravel", true], ["PHP", false], ["Python", false], ["REST APIs", true], ["GraphQL", false], ["JWT", false]] },
  { num: "03", title: "databases",        items: [["PostgreSQL", true], ["MySQL", true], ["MongoDB", false], ["Firebase", false], ["Schema design", false], ["Query tuning", false]] },
  { num: "04", title: "cms & headless",   items: [["WordPress", true], ["WooCommerce", true], ["ACF Pro", false], ["Sanity", false], ["GROQ", false], ["Headless flows", false]] },
  { num: "05", title: "devops & ci/cd",   items: [["Docker", true], ["GitHub Actions", true], ["Linux", true], ["Nginx", false], ["Apache", false], ["Bash", false], ["UptimeRobot", false], ["Kubernetes", false]] },
  { num: "06", title: "cloud & learning", items: [["GCP", false], ["AWS (training)", false], ["AWS Academy", false], ["Flutter", false], ["React Native", false], ["MSc CS", false]] },
];

export interface Experiment {
  name: string;
  kind: string;
  year: string;
  desc: string;
  tags: string[];
  glyph: string;
}

export const EXPERIMENTS: Experiment[] = [
  { name: "saas-ecommerce-platform",    kind: "saas · client",       year: "2024", desc: "Customer-facing SaaS where admins compose subscription plans in a Next.js + TypeScript app, plans persist into WooCommerce via REST, and the cross-domain checkout hands customers back to the polished frontend after payment.", tags: ["next.js", "typescript", "woocommerce", "rest"], glyph: "~/saas/checkout-bridge" },
  { name: "wp-gatsby-theme-framework",  kind: "framework · internal", year: "2023", desc: "Reusable theme framework mapping ACF Pro field groups to typed Gutenberg blocks. Cut new-project setup by ~50%; static generation delivered up to 70% faster page loads vs. the PHP-rendered baseline.", tags: ["gatsby", "wordpress", "acf-pro", "ssg"], glyph: "themes/composable" },
  { name: "devops-console",             kind: "internal tool",        year: "2024", desc: "Internal console that turns rsync, DB dumps, builds and deploys into point-and-click actions for less-technical teammates. Python backend, Next.js frontend — a small DevOps gateway for the whole studio.", tags: ["python", "next.js", "rsync", "ops"], glyph: "$ ops-console up" },
  { name: "time-task-leave-tracker",    kind: "internal tool",        year: "2023", desc: "Replaced a tangle of spreadsheets with a single Next.js + Laravel + MySQL tool, giving PMs daily visibility into team hours, tasks, and leave balances.", tags: ["next.js", "laravel", "mysql"], glyph: "tracker/dashboard" },
  { name: "storage-watcher",            kind: "reliability",          year: "2024", desc: "Killed recurring staging outages across 45+ hosted sites. A custom storage monitor with an in-house SMTP alerter warns before disk fills — disk-related downtime went to zero.", tags: ["bash", "smtp", "linux", "nginx"], glyph: "/var/log/full?" },
  { name: "expense-tracker",            kind: "personal · wip",       year: "2025", desc: "End-to-end expense tracker: typed REST API on NestJS + PostgreSQL, a Next.js web client, and a React Native mobile app — all sharing one backend.", tags: ["nestjs", "next.js", "react native", "postgres"], glyph: "~/projects/expense" },
  { name: "self-hosted-dev-infra",      kind: "homelab",              year: "2025", desc: "Personal server running WordPress, Next.js, NestJS and PostgreSQL stacks in Docker. Used as a testbed for new tooling; currently migrating workloads to Kubernetes.", tags: ["docker", "linux", "kubernetes", "homelab"], glyph: "k8s migration in progress" },
  { name: "sanity-headless-cms",        kind: "headless",             year: "2023", desc: "Headless setup with Sanity as the content backend and Next.js as the frontend. Custom schemas + GROQ queries give editors structured authoring without coupling them to the rendering layer.", tags: ["sanity", "next.js", "groq"], glyph: "schemas/*.ts" },
];

export interface CareerItem {
  when: string;
  role: string;
  org: string;
  desc: string;
  stack: string[];
  dim?: boolean;
}

export const CAREER: CareerItem[] = [
  { when: "Nov 2022 — Present", role: "Full-Stack Developer",                          org: "— Smashy Design (Pvt) Ltd.", desc: "Built a customer-facing SaaS end to end (Next.js + headless WordPress + WooCommerce). Delivered 30+ WordPress backends with ACF Pro page-builders, set up GitHub Actions CI/CD across Dev → QA → UAT → Prod cutting deployment time by 90%, and rolled out UptimeRobot across 45+ production sites maintaining 99.99% uptime.", stack: ["Next.js", "TypeScript", "Laravel", "WordPress", "Docker", "GitHub Actions"] },
  { when: "Jun 2021 — Nov 2022", role: "Freelance Developer",                          org: "— Self-employed",            desc: "Shipped 12+ client sites end to end — responsive frontends, REST integrations, live Linux deployments. Improved Core Web Vitals by up to 70% on assigned projects. Multiple repeat engagements and referrals.", stack: ["React", "WordPress", "Node.js", "Linux"] },
  { when: "Oct 2020 — May 2021", role: "Structural & Geotechnical Design Engineer",    org: "— SCG Engineers (Pvt) Ltd",  desc: "Automated repetitive design calculations with spreadsheet macros and scripts — about 30% less manual computation, fewer input errors, ~15% material-cost reduction on assigned projects. This is where I realised code had a bigger impact than concrete, and switched paths.", stack: ["VBA", "Excel", "AutoCAD"] },
];

export const EDUCATION: CareerItem[] = [
  { when: "2024 — Present", role: "MSc in Computer Science",          org: "— University of Sri Jayewardenepura", desc: "Part-time, alongside full-time work. Deepening fundamentals while staying close to delivery.", stack: ["in progress"] },
  { when: "In progress",    role: "AWS Academy — Cloud Computing",    org: "— Certification track",               desc: "Working through the AWS Academy cloud-computing coursework alongside the MSc — bridging from self-managed Linux infra into managed AWS services.", stack: ["AWS", "cloud"] },
  { when: "2015 — 2020",    role: "BSc (Hons) Engineering — Civil Engineering", org: "— University of Peradeniya",  desc: "Originally trained as a civil engineer. Automating design calculations with macros and scripts is what eventually pulled me into software full time.", stack: [], dim: true },
];

export const TWEAK_DEFAULTS = {
  theme:   "dark",
  accent:  "#2bd4a4",
  font:    "sans",
  density: "regular",
  hero:    "terminal",
  anim:    "normal",
};

export const ACCENTS = ["#2bd4a4", "#9aa6ff", "#ff8a5b", "#e0c050"];

export interface ScriptLine {
  type: "cmd" | "out" | "status" | "blink";
  text?: string;
  cls?: string;
}

export const SCRIPT: ScriptLine[] = [
  { type: "cmd",    text: "whoami" },
  { type: "out",    text: "uditha-pathirana  ·  full-stack developer  ·  4+ yrs  ·  pannipitiya, lk" },
  { type: "cmd",    text: "cat /etc/intent" },
  { type: "out",    text: "ship product end to end\nautomate the boring parts twice\nstay close to production" },
  { type: "cmd",    text: "ls ~/skills" },
  { type: "out",    text: "next.js/  react/  typescript/  laravel/  node/  postgres/  docker/  linux/" },
  { type: "cmd",    text: "uptime --status" },
  { type: "status" },
  { type: "cmd",    text: "echo $OPEN_TO_OPPORTUNITIES" },
  { type: "out",    text: "true", cls: "accent" },
  { type: "blink" },
];
