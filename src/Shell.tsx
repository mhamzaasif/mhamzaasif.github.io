import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./Navbar";
import { useRevealObserver } from "./lib";

function Shell({ page, children }: { page: "home" | "projects"; children: ReactNode }) {
  const [progress, setProgress] = useState(0);

  useRevealObserver();

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.title =
      page === "projects"
        ? "Projects — Muhammad Hamza"
        : "Muhammad Hamza — Full Stack Engineer";
  }, [page]);

  return (
    <div className="site-shell">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <Navbar />

      <main id="top">{children}</main>

      <footer className="footer container" data-reveal>
        <span>© {new Date().getFullYear()} Muhammad Hamza</span>
        <span>Build things that matter.</span>
        <button
          className="footer-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </footer>
    </div>
  );
}

export default Shell;