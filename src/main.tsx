import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";
import Projects from "./Projects";
import CaseStudy from "./CaseStudy";
import { projects } from "./data/projects";
import { scrollToSection, useRoute } from "./router";

function Root() {
  const route = useRoute();

  useEffect(() => {
    if (route.page === "home") {
      if (route.section) scrollToSection(route.section);
      else window.scrollTo(0, 0);
      return;
    }
    window.scrollTo(0, 0);
  }, [route]);

  let content;
  if (route.page === "home") {
    content = <App />;
  } else if (route.page === "project") {
    const project = route.projectId
      ? projects.find((p) => p.id === route.projectId)
      : undefined;
    content = project ? <CaseStudy key={project.id} project={project} /> : <Projects />;
  } else {
    content = <Projects />;
  }

  return content;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);