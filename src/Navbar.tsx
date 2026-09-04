import { useEffect, useState } from "react";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { navigate, projectsHref } from "./router";
import { useTheme } from "./theme";

const sections = ["work", "stack", "about", "contact"] as const;

function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (target: string) => {
    setMenuOpen(false);
    navigate(target);
  };

  return (
    <header className={`nav-wrap${scrolled ? " scrolled" : ""}`}>
      <nav className="nav container">
        <a
          className="brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go("");
          }}
          aria-label="Muhammad Hamza home"
        >
          <span className="brand-mark">MH</span>
          <span>mhamzaasif</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a
            href={projectsHref()}
            onClick={(e) => {
              e.preventDefault();
              go("/projects");
            }}
          >
            projects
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
          <a
            className="nav-github"
            href="https://github.com/mhamzaasif"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> GitHub
          </a>
          <button
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span className="toggle-icon" key={theme}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </span>
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;