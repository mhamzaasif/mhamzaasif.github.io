import type { MouseEvent } from "react";
import type { Project } from "./data/projects";
import { projects } from "./data/projects";
import { ProjectIcon } from "./ProjectIcon";
import { navigate, projectsHref } from "./router";
import Shell from "./Shell";
import { statusLabel } from "./StatusBadge";

function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const go = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <Shell page="project" title={`${project.title} — Muhammad Hamza`}>
      <section className="page-head container">
        <a className="case-back" href={projectsHref()} onClick={go("/projects")}>
          ← All projects
        </a>
        <h1>
          <ProjectIcon name={project.icon} size={32} />
          {project.title}
        </h1>
        <p>{project.subtitle}</p>
      </section>

      <section className="section case-body container">
        <aside className="case-aside">
          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role ?? "—"}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{statusLabel[project.status]}</dd>
            </div>
            {project.timeline && (
              <div>
                <dt>Timeline</dt>
                <dd>{project.timeline}</dd>
              </div>
            )}
            {project.team && (
              <div>
                <dt>Team</dt>
                <dd>{project.team}</dd>
              </div>
            )}
            <div>
              <dt>Stack</dt>
              <dd>{project.tags.join(", ")}</dd>
            </div>
            {project.links?.map((link) => (
              <div key={link.label}>
                <dt>Link</dt>
                <dd>
                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.label} ↗
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          {project.status === "nda" && (
            <p className="case-nda-note">
              Under NDA — more detail is available on request.
            </p>
          )}
        </aside>

        <div className="case-content">
          {project.image && (
            <img className="case-image" src={project.image} alt={`${project.title} preview`} />
          )}

          <h2>Overview</h2>
          <p>{project.overview}</p>

          <h2>Approach</h2>
          <p>{project.approach}</p>

          <h2>What I did</h2>
          <ul>
            {project.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Outcome</h2>
          <p>{project.outcome}</p>
        </div>
      </section>

      <nav className="case-nav container">
        <a href={projectsHref(prev.id)} onClick={go(`/projects/${prev.id}`)}>
          <small>Previous</small>
          {prev.title}
        </a>
        <a className="next" href={projectsHref(next.id)} onClick={go(`/projects/${next.id}`)}>
          <small>Next</small>
          {next.title}
        </a>
      </nav>
    </Shell>
  );
}

export default CaseStudy;
