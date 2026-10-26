import { useEffect, type ReactNode } from "react";
import Navbar from "./Navbar";

function Shell({
  page,
  title,
  children,
}: {
  page: "home" | "projects" | "project";
  title?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title =
      title ??
      (page === "projects"
        ? "Projects — Muhammad Hamza"
        : "Muhammad Hamza — Full Stack Engineer");
  }, [page, title]);

  return (
    <div className="site-shell">
      <Navbar />

      <main id="top">{children}</main>

      <footer className="footer container">
        <span>© {new Date().getFullYear()} Muhammad Hamza</span>
        <a href="https://github.com/mhamzaasif/mhamzaasif.github.io" target="_blank" rel="noreferrer">
          Source
        </a>
      </footer>
    </div>
  );
}

export default Shell;
