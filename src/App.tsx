import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Rocket,
  Server,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

function revealDelay(ms: number): CSSProperties {
  return {
    "--reveal-delay": `${ms}ms`,
  } as CSSProperties & { "--reveal-delay": string };
}

const technologies = [
  ["TypeScript", "Primary language", "TS"],
  ["React / Next.js", "Web applications", "RE"],
  ["React Native / Expo", "Cross-platform mobile", "RN"],
  ["Node.js / NestJS", "Backend systems", "NO"],
  ["PostgreSQL / MySQL", "Data & persistence", "DB"],
  ["Docker / AWS", "Infrastructure", "DX"],
  ["Ruby on Rails", "Backend & APIs", "RA"],
  ["AI / RAG", "Local AI experiments", "AI"],
];

const projects = [
  {
    number: "01",
    title: "Together Up",
    type: "Cross-platform mobile product",
    description:
      "A production React Native / Expo application involving authentication, navigation architecture, messaging, media uploads, API state management and native iOS / Android delivery.",
    tags: ["React Native", "Expo", "TypeScript", "RTK Query"],
  },
  {
    number: "02",
    title: "Real-time Communication",
    type: "Messaging & notification infrastructure",
    description:
      "Worked on messaging and notification systems, focusing on reliability, application stability and the engineering details behind real-time product experiences.",
    tags: ["React", "Node.js", "Realtime", "Production"],
  },
  {
    number: "03",
    title: "Offline AI / RAG",
    type: "AI engineering experiments",
    description:
      "Exploring practical local AI systems for document retrieval and natural-language-to-SQL workflows using vector search and locally hosted LLMs.",
    tags: ["RAG", "FAISS", "Chroma", "LLMs"],
  },
];

const experience = [
  {
    company: "OTNexus",
    role:"Product Lead",
    period: "2025 - Present",
    points:[
      "Analyze business requirements and translate them into deliverables",
      "Brought 5+ ideas into reality with PoCs",
      "Highlight technical risks early and make informed decisions",
      "Ensure smooth transition from development environment to client premises"
    ]
  },
  {
    company: "Mosaik Inc.",
    role: "Software Engineer / Product Engineering",
    period: "2024 — 2025",
    points: [
      "Stabilized production applications and reduced crash rates by ~30%.",
      "Improved messaging and notification infrastructure.",
      "Worked across product requirements, implementation and production troubleshooting.",
    ],
  },
  {
    company: "Intech Process Automation",
    role: "Software Engineer",
    period: "Earlier",
    points: [
      "Built enterprise software and data-driven systems in an industrial automation environment.",
    ],
  },
  {
    company: "Phaedra Solutions",
    role: "Software Engineer",
    period: "Earlier",
    points: [
      "Delivered full-stack applications and backend services across client projects.",
    ],
  },
];

const marqueeItems = [
  "React",
  "React Native",
  "Expo",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "AWS",
  "Docker",
  "AI / RAG",
];

const terminalLines = [
  "whoami",
  "product-minded engineer",
  "focus",
  "web · mobile · backend · infrastructure",
  "currently",
  "AI / RAG / local LLMs",
];

function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          const dur = 1600;
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(to * eased);
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Terminal() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= terminalLines.length) {
      const t = setTimeout(() => {
        setLineIdx(0);
        setCharIdx(0);
      }, 5200);
      return () => clearTimeout(t);
    }
    const line = terminalLines[lineIdx];
    if (charIdx >= line.length) {
      const t = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 260);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCharIdx((c) => c + 1), 55);
    return () => clearTimeout(t);
  }, [lineIdx, charIdx]);

  const rows: ReactNode[] = [];
  for (let i = 0; i < lineIdx; i++) {
    rows.push(
      i % 2 === 0 ? (
        <div key={i}>
          <span className="terminal-prompt">$</span> {terminalLines[i]}
        </div>
      ) : (
        <div className="terminal-output" key={i}>
          {terminalLines[i]}
        </div>
      )
    );
  }
  if (lineIdx < terminalLines.length) {
    rows.push(
      lineIdx % 2 === 0 ? (
        <div key={lineIdx}>
          <span className="terminal-prompt">$</span>{" "}
          {terminalLines[lineIdx].slice(0, charIdx)}
          <span className="terminal-cursor" />
        </div>
      ) : (
        <div className="terminal-output" key={lineIdx}>
          {terminalLines[lineIdx].slice(0, charIdx)}
          <span className="terminal-cursor" />
        </div>
      )
    );
  }
  return <div className="terminal">{rows}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (els.length === 0 || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className={`nav-wrap${scrolled ? " scrolled" : ""}`}>
        <nav className="nav container">
          <a
            className="brand"
            href="#top"
            onClick={closeMenu}
            aria-label="Muhammad Hamza home"
          >
            <span className="brand-mark">MH</span>
            <span>mhamzaasif</span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["work", "about", "stack", "contact"].map((item) => (
              <a key={item} href={`#${item}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a
              className="nav-github"
              href="https://github.com/mhamzaasif"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span className="toggle-icon" key={theme}>
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </span>
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> FULL STACK ENGINEER · PRODUCT LEAD
            </div>
            <h1 className="pacifico-regular ctp-teal">
              I build software
              <span> that moves products forward.</span>
            </h1>
            <p className="hero-text">
              {new Date().getFullYear() - new Date("01/01/2019").getFullYear()}{"+ "}
              years building production web, mobile and backend systems — from
              the first POC to deployment, stabilization and continuous
              improvement.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">
                View my work <ArrowDown size={17} />
              </a>
              <a
                className="button ghost"
                href="https://github.com/mhamzaasif"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <span className="status-dot" /> Open to interesting problems
              </span>
              <span>Based in Pakistan · Working globally</span>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-top">
              <span>ENGINEERING PROFILE</span>
              <span className="live-dot" />
            </div>
            <div className="profile-grid">
              <div className="profile-stat">
                <strong>7+</strong>
                <span>Years experience</span>
              </div>
              <div className="profile-stat">
                <strong>∞</strong>
                <span>Problems to solve</span>
              </div>
              <div className="profile-stat">
                <strong>4</strong>
                <span>Product layers</span>
              </div>
              <div className="profile-stat">
                <strong>1</strong>
                <span>Ownership mindset</span>
              </div>
            </div>
            <Terminal />
          </div>
        </section>

        <section className="marquee-section">
          <div className="marquee container">
            <div className="marquee-track">
              {marqueeItems.map((item) => (
                <span key={item}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
            <div className="marquee-track" aria-hidden="true">
              {marqueeItems.map((item) => (
                <span key={item}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section container">
          <div className="section-heading">
            <div data-reveal="left">
              <div className="eyebrow">SELECTED WORK</div>
              <h2>Built for the real world.</h2>
            </div>
            <p data-reveal="right" style={revealDelay(120)}>
              Not just features — production systems designed to survive real
              users, changing requirements and deployment day.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, i) => (
              <article
                className="project-card"
                key={project.number}
                data-reveal
                style={revealDelay(i * 110)}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-icon">
                  <Layers3 size={21} />
                </div>
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="impact-section">
          <div className="container impact">
            <div className="impact-intro" data-reveal="left">
              <div className="eyebrow">ENGINEERING IMPACT</div>
              <h2>Ownership beyond the code.</h2>
              <p>
                I like being close enough to the product to understand why
                something matters — and technical enough to decide how it should
                be built.
              </p>
            </div>
            <div className="impact-items">
              <div data-reveal style={revealDelay(100)}>
                <strong>
                  <CountUp to={30} prefix="~" suffix="%" />
                </strong>
                <span>crash-rate reduction through stabilization work</span>
              </div>
              <div data-reveal style={revealDelay(200)}>
                <strong>
                  0 → <CountUp to={1} />
                </strong>
                <span>POCs, product features and implementation paths</span>
              </div>
              <div data-reveal style={revealDelay(300)}>
                <strong>Full stack</strong>
                <span>frontend, mobile, APIs, data and infrastructure</span>
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="section container">
          <div className="section-heading">
            <div data-reveal="left">
              <div className="eyebrow">TECHNICAL STACK</div>
              <h2>The tools I reach for.</h2>
            </div>
            <p data-reveal="right" style={revealDelay(120)}>
              A practical stack for building, shipping and maintaining modern
              products.
            </p>
          </div>

          <div className="tech-grid">
            {technologies.map(([name, desc, code], i) => (
              <div
                className="tech-card"
                key={name}
                data-reveal
                style={revealDelay(i * 60)}
              >
                <span className="tech-code">{code}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section about container">
          <div className="about-sticky" data-reveal="left">
            <div className="eyebrow">ABOUT</div>
            <h2>Engineering with a product mindset.</h2>
          </div>
          <div className="about-copy">
            <p className="lead" data-reveal="right">
              I enjoy the space where engineering, product and problem-solving
              overlap.
            </p>
            <p data-reveal="right" style={revealDelay(100)}>
              My work spans web applications, cross-platform mobile products,
              backend services, data integrations and production infrastructure.
              I’m comfortable moving from an ambiguous requirement to a
              technical plan, a working POC, and eventually a reliable
              production implementation.
            </p>
            <p data-reveal="right" style={revealDelay(180)}>
              I care about architecture, but I care just as much about shipping.
              The best solution is usually the one that is understandable,
              maintainable and useful to the people who actually depend on it.
            </p>

            <div className="principles" data-reveal="right" style={revealDelay(260)}>
              <div>
                <Code2 size={19} />
                <span>Build simply</span>
              </div>
              <div>
                <Rocket size={19} />
                <span>Ship deliberately</span>
              </div>
              <div>
                <Server size={19} />
                <span>Own production</span>
              </div>
              <div>
                <Sparkles size={19} />
                <span>Keep learning</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section timeline-section container">
          <div className="section-heading">
            <div data-reveal="left">
              <div className="eyebrow">EXPERIENCE</div>
              <h2>A track record of shipping.</h2>
            </div>
          </div>
          <div className="timeline">
            {experience.map((item, i) => (
              <article
                className="timeline-item"
                key={item.company}
                data-reveal
                style={revealDelay(i * 110)}
              >
                <div className="timeline-marker">
                  <BriefcaseBusiness size={16} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span>{item.period}</span>
                    <span>{item.company}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ai-section">
          <div className="container ai-grid">
            <div data-reveal="left">
              <div className="eyebrow">CURRENTLY EXPLORING</div>
              <h2>AI that belongs in products.</h2>
              <p>
                I’m exploring local LLMs, RAG and vector search with a focus on
                practical workflows — especially document intelligence and
                natural-language-to-SQL systems that can run close to the data.
              </p>
            </div>
            <div className="ai-orbit" data-reveal="zoom">
              <div className="orbit-center">AI</div>
              <span className="orbit-chip chip-a">RAG</span>
              <span className="orbit-chip chip-b">LLMs</span>
              <span className="orbit-chip chip-c">FAISS</span>
              <span className="orbit-chip chip-d">GGUF</span>
              <span className="orbit-chip chip-e">Chroma</span>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section container">
          <div className="contact-card" data-reveal="zoom">
            <div className="eyebrow">LET'S BUILD SOMETHING</div>
            <h2>Have an interesting problem?</h2>
            <p>
              I'm always interested in ambitious products, difficult engineering
              problems and good conversations.
            </p>
            <div className="contact-actions">
              <a
                className="button primary"
                href="mailto:YOUR_EMAIL@example.com"
              >
                <Mail size={17} /> Get in touch
              </a>
              <a
                className="button ghost"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
              <a
                className="button ghost"
                href="https://github.com/mhamzaasif"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container" data-reveal>
        <span>© {new Date().getFullYear()} Muhammad Hamza</span>
        <span>Build things that matter.</span>
        <a href="#top" aria-label="Back to top">
          <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}

export default App;
