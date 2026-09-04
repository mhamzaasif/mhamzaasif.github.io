import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Server,
  Sparkles,
} from "lucide-react";
import { projects } from "./data/projects";
import { revealDelay } from "./lib";
import { ProjectIcon } from "./ProjectIcon";
import { navigate, projectsHref } from "./router";
import Shell from "./Shell";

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

const experience = [
  {
    company: "OTNexus",
    roles: [{ role: "Product Lead", period: "2025 - Present" }],
    points: [
      "Analyze business requirements and translate them into deliverables",
      "Brought 5+ ideas into reality with PoCs",
      "Highlight technical risks early and make informed decisions",
      "Ensure smooth transition from development environment to client premises",
    ],
  },
  {
    company: "Mosaik Inc.",
    roles: [{ role: "Senior Software Engineer", period: "March 2024 - February 2025" }],
    points: [
      "Product stability: Resolved technical debt, addressed bottlenecks and implemented proactive monitoring, collaborating cross-functionally to enhance performance and user experience.",
      "User engagement: Designed and optimized a personalized, data-driven notification system, significantly boosting user interaction across the platform.",
      "Crash reduction: Reduced crash rates by ~30% through deep debugging, defect resolution and rewriting core application components for enhanced stability.",
      "Realtime messaging: Overhauled messaging infrastructure with socket-based communication, enabling high-concurrency support and scalable realtime experiences.",
    ],
  },
  {
    company: "Intech Process Automation",
    roles: [
      { role: "Senior Software Engineer", period: "June 2023 - February 2024" },
      { role: "Software Engineer", period: "December 2022 - June 2023" },
    ],
    points: [
      "Technical excellence: Architected and developed robust web applications on the MERN stack, delivering scalable, feature-rich solutions and addressing complex industrial-level challenges.",
      "Team leadership: Trained and mentored team members, fostering a culture of continuous improvement, knowledge sharing and professional growth.",
      "Collaborative success: Worked on projects of industrial scale, elevating team productivity and performance through effective leadership and coaching.",
    ],
  },
  {
    company: "Phaedra Solutions",
    roles: [
      { role: "Software Engineer", period: "April 2021 - November 2022" },
      { role: "Associate Software Engineer", period: "April 2020 - March 2021" },
    ],
    points: [
      "Technical expertise: MERN stack development with Node.js, Express, React and MongoDB, plus NestJS, Next.js, SCSS and React Native for mobile app development.",
      "Leadership: Transitioned into a project lead role — oversaw the development process, managed resources, mentored team members and guided projects to delivery.",
      "Client communication: Acted as the bridge between technical teams and clients, gathering and integrating feedback to ensure alignment and satisfaction.",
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
  return (
    <Shell page="home">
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
            {new Date().getFullYear() - new Date("01/01/2019").getFullYear()}{" "}
            years building production web, mobile and backend systems — from the
            first POC to deployment, stabilization and continuous improvement.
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
                <ProjectIcon name={project.icon} size={21} />
              </div>
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="tag-row">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="project-link"
                href={projectsHref(project.id)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${project.id}`);
                }}
              >
                View details <ArrowUpRight size={13} />
              </a>
            </article>
          ))}
        </div>

        <div className="work-cta">
          <a
            className="button ghost"
            href={projectsHref()}
            onClick={(e) => {
              e.preventDefault();
              navigate("/projects");
            }}
          >
            Explore all projects <ArrowUpRight size={15} />
          </a>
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
            I’m comfortable moving from an ambiguous requirement to a technical
            plan, a working POC, and eventually a reliable production
            implementation.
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
                <div className="timeline-meta timeline-meta-company">
                  <span>{item.company}</span>
                </div>
                {item.roles.map((role) => (
                  <div className="timeline-role" key={`${role.role}-${role.period}`}>
                    <div className="timeline-meta">
                      <span>{role.period}</span>
                    </div>
                    <h3>{role.role}</h3>
                  </div>
                ))}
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
              href="mailto:m.hamzaasifjaved@gmail.com"
            >
              <Mail size={17} /> Get in touch
            </a>
            <a
              className="button ghost"
              href="https://www.linkedin.com/in/muhammad-hamza-asif-javed/"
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
    </Shell>
  );
}

export default App;