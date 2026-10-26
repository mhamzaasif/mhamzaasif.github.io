import { useState } from "react";
import { navigate, projectsHref } from "./router";
import { useTheme } from "./theme";

const sections = ["work", "experience", "education", "about", "contact"] as const;

function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (target: string) => {
    setMenuOpen(false);
    navigate(target);
  };

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("");
          }}
        >
          Muhammad Hamza
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a
            href={projectsHref()}
            onClick={(e) => {
              e.preventDefault();
              go("/projects");
            }}
          >
            Projects
          </a>
          {sections.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={(e) => {
                e.preventDefault();
                go(item);
              }}
            >
              {item}
            </a>
          ))}
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
