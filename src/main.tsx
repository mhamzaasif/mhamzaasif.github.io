import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import App from "./App";
import Projects from "./Projects";
import { scrollToSection, useRoute } from "./router";

function Root() {
  const route = useRoute();

  useEffect(() => {
    if (route.page === "projects") {
      document.title = "Projects — Muhammad Hamza";
      if (route.projectId) scrollToSection(route.projectId);
      else window.scrollTo(0, 0);
      return;
    }
    if (route.section) scrollToSection(route.section);
    else window.scrollTo(0, 0);
  }, [route]);

  return route.page === "projects" ? <Projects /> : <App />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>
);