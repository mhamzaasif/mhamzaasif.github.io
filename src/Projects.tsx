import { ArrowUpRight, Github, Mail } from "lucide-react";
import { projects } from "./data/projects";
import { revealDelay } from "./lib";
import { ProjectIcon } from "./ProjectIcon";
import { navigate } from "./router";
import Shell from "./Shell";

function Projects() {
  return (
    <Shell page="projects">
      <section className="projects-hero container">
        <div className="eyebrow">
          <span /> PROJECTS
        </div>
        <h1>Products I've built for the real world.</h1>
        <p>
          From education marketplaces and esports platforms to healthcare CRM
          systems and Shopify apps — full products designed, built and shipped
          for real users.
        </p>
        <div className="projects-hero-meta" data-reveal="left">
          <strong>{String(projects.length).padStart(2, "0")}</strong>
          <span>projects · full stack to production</span>
        </div>
      </section>

      <section className="section projects-list container">
        {projects.map((project, i) => (
          <article
            className="project-showcard"
            id={project.id}
            key={project.id}
            data-reveal
            style={revealDelay(i * 90)}
          >
            <div className="showcard-side">
              <span className="project-number">{project.number}</span>
              <div className="project-icon">
                <ProjectIcon name={project.icon} size={21} />
              </div>
            </div>
            <div className="showcard-body">
              <span className="project-type">{project.type}</span>
              <h3>{project.title}</h3>
              {project.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {project.links && project.links.length > 0 && (
                <div className="showcard-foot">
                  {project.links.map((link) => (
                    <a
                      className="showcard-link"
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="section projects-cta container">
        <div className="projects-end" data-reveal="zoom">
          <div className="eyebrow">WORKING ON SOMETHING?</div>
          <h2>Want to talk about a product?</h2>
          <p>
            I'm always interested in ambitious products, difficult engineering
            problems and good conversations.
          </p>
          <div className="contact-actions">
            <a
              className="button primary"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("contact");
              }}
            >
              <Mail size={17} /> Get in touch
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

export default Projects;