import type { MouseEvent } from "react";
import { projects } from "./data/projects";
import { ProjectIcon } from "./ProjectIcon";
import { navigate, projectsHref } from "./router";
import Shell from "./Shell";
import { StatusBadge } from "./StatusBadge";

function Projects() {
  const openStudy = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(`/projects/${id}`);
  };

  return (
    <Shell page="projects">
      <section className="page-head container">
        <h1>Projects</h1>
        <p>
          Education marketplaces, esports platforms, healthcare CRM systems and
          Shopify apps — {projects.length} products built and shipped for real
          users. Some are under NDA, so details there are limited.
        </p>
      </section>

      <section className="section container">
        <ol className="project-list">
          {projects.map((project) => (
            <li key={project.id} id={project.id}>
              <span className="work-num">{project.number}</span>
              <div>
                <div className="project-list-top">
                  <h2>
                    <a href={projectsHref(project.id)} onClick={openStudy(project.id)}>
                      <ProjectIcon name={project.icon} size={20} />
                      {project.title}
                    </a>
                  </h2>
                  <StatusBadge status={project.status} />
                </div>
                <p className="project-sub">{project.subtitle}</p>
                <p>{project.summary}</p>
                <p className="project-tags">{project.tags.slice(0, 4).join(" · ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}

export default Projects;
