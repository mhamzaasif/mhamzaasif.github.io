import { projects } from "./data/projects";
import { ProjectIcon } from "./ProjectIcon";
import { navigate, projectsHref } from "./router";
import Shell from "./Shell";
import { StatusBadge } from "./StatusBadge";

const EMAIL = "m.hamzaasifjaved@gmail.com";

const stack = [
  ["Frontend", "React, Next.js, React Native, Expo"],
  ["Backend", "Node.js, NestJS, Express, Ruby on Rails"],
  ["Data", "PostgreSQL, MySQL, MongoDB"],
  ["Infrastructure", "Docker, AWS"],
  ["Exploring", "Local LLMs, RAG, FAISS, Chroma"],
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

// "Label: text" bullets read better with the label set apart.
function Point({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i < 0 || i > 30) return <li>{text}</li>;
  return (
    <li>
      <strong>{text.slice(0, i)}.</strong> {text.slice(i + 2)}
    </li>
  );
}

function App() {
  const years = new Date().getFullYear() - 2020;

  return (
    <Shell page="home">
      <section className="hero container">
        <h1>Muhammad Hamza</h1>
        <p className="hero-role">Full stack engineer &amp; product lead</p>
        <p className="hero-text">
          For {years} years I've taken web, mobile and backend products from a
          first proof of concept through deployment and the long stretch of
          stabilizing them afterwards. Right now I'm Product Lead at OTNexus,
          turning business requirements into things that ship.
        </p>
        <dl className="hero-facts">
          <div>
            <dt>Based in</dt>
            <dd>Pakistan, GMT+5 — overlaps with US &amp; EU hours</dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>Remote full-time and contract work</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>Email</a>
              {" · "}
              <a href="https://github.com/mhamzaasif" target="_blank" rel="noreferrer">
                GitHub
              </a>
              {" · "}
              <a
                href="https://www.linkedin.com/in/muhammad-hamza-asif-javed/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section id="work" className="section container">
        <header className="section-head">
          <h2>Selected work</h2>
          <a
            href={projectsHref()}
            onClick={(e) => {
              e.preventDefault();
              navigate("/projects");
            }}
          >
            All projects →
          </a>
        </header>

        <ol className="work-list">
          {projects.map((project) => (
            <li key={project.id}>
              <a
                className="work-row"
                href={projectsHref(project.id)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${project.id}`);
                }}
              >
                <span className="work-num">{project.number}</span>
                <span className="work-title">
                  <ProjectIcon name={project.icon} size={16} />
                  {project.title}
                </span>
                <span className="work-sub">{project.subtitle}</span>
                <StatusBadge status={project.status} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section id="experience" className="section container">
        <header className="section-head">
          <h2>Experience</h2>
        </header>
        <div className="exp-list">
          {experience.map((item) => (
            <article className="exp-item" key={item.company}>
              <div className="exp-roles">
                {item.roles.map((role) => (
                  <div key={`${role.role}-${role.period}`}>
                    <span className="exp-period">{role.period}</span>
                    <span className="exp-role">{role.role}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3>{item.company}</h3>
                <ul>
                  {item.points.map((point) => (
                    <Point key={point} text={point} />
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="section container">
        <header className="section-head">
          <h2>Education</h2>
        </header>
        <div className="exp-list">
          <article className="exp-item">
            <div className="exp-roles">
              <div>
                <span className="exp-period">2016 - 2019</span>
                <span className="exp-role">BSc Computer Science</span>
              </div>
            </div>
            <div>
              <h3>University of Central Punjab</h3>
            </div>
          </article>
        </div>
      </section>

      <section id="about" className="section container about">
        <header className="section-head">
          <h2>About</h2>
        </header>
        <div className="about-copy">
          <p>
            My work spans web applications, cross-platform mobile products,
            backend services, data integrations and production infrastructure.
            I'm comfortable starting from an ambiguous requirement, turning it
            into a technical plan and a working POC, and then seeing it through
            to a production system people rely on.
          </p>
          <p>
            I care about architecture, but I care just as much about shipping.
            The best solution is usually the one that is understandable,
            maintainable and useful to the people who depend on it.
          </p>
          <p>
            Lately I've been working with local LLMs, RAG and vector search —
            mostly document intelligence and natural-language-to-SQL systems
            that run close to the data instead of in someone else's cloud.
          </p>
        </div>
        <dl className="stack-list">
          {stack.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="section container contact">
        <header className="section-head">
          <h2>Contact</h2>
        </header>
        <p>
          If you're building something and want another engineer who also
          thinks about the product, write to me.
        </p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </section>
    </Shell>
  );
}

export default App;
