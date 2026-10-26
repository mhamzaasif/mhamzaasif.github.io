import { useEffect, useState } from "react";

export type Route = {
  page: "home" | "projects" | "project";
  section?: string;
  projectId?: string;
};

export function getRoute(): Route {
  const hash = window.location.hash;
  if (hash.startsWith("#/")) {
    const parts = hash.slice(2).split("/").filter(Boolean);
    if (parts[0] === "projects") {
      if (parts[1]) return { page: "project", projectId: decodeURIComponent(parts[1]) };
      return { page: "projects" };
    }
    return { page: "home" };
  }
  return { page: "home", section: hash.replace(/^#/, "") || undefined };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    const onChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);

  return route;
}

export const projectsHref = (id?: string) =>
  id ? `#/projects/${encodeURIComponent(id)}` : "#/projects";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToSection(id: string, attempts = 0) {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: Math.max(y, 0), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }
  if (attempts < 20) setTimeout(() => scrollToSection(id, attempts + 1), 60);
}

export function navigate(target: string) {
  const current = getRoute();

  if (target.startsWith("/")) {
    window.location.hash = target;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }

  if (target === "") {
    window.location.hash = "";
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    return;
  }

  if (current.page !== "home") {
    window.location.hash = target;
    return;
  }

  history.replaceState(null, "", `#${target}`);
  scrollToSection(target);
}