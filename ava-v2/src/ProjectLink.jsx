import { flushSync } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./project-transition.css";

function plainClick(e) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

export function ProjectLink({ to, ...props }) {
  const navigate = useNavigate();
  function open(e) {
    if (!plainClick(e)) return;
    e.preventDefault();
    const cover = e.currentTarget.querySelector(".view-wide, .cover");
    const portfolio = {
      y: window.scrollY,
      expanded: Array.from(document.querySelectorAll("#about details"), el => el.open),
    };
    // Store the position on this particular history entry, including hash links.
    history.replaceState({ ...history.state, portfolio }, "");
    const go = () => navigate(to, { state: { fromProjects: true } });
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      go();
      return;
    }
    cover.style.viewTransitionName = "project-cover";
    const transition = document.startViewTransition(async () => {
      flushSync(go);
      const image = document.querySelector("[data-project-cover]");
      if (!image) return;
      // The source and destination use the same asset. Bound the wait on slow devices.
      await Promise.race([
        image.decode().catch(() => {}),
        new Promise(resolve => setTimeout(resolve, 180)),
      ]);
    });
    transition.finished.finally(() => cover.style.removeProperty("view-transition-name"));
  }
  return <Link {...props} to={to} onClick={open} />;
}

export function BackToProjects({ children }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  function back(e) {
    if (!plainClick(e) || !state?.fromProjects) return;
    e.preventDefault();
    navigate(-1);
  }
  return <Link to="/#work" onClick={back}>{children}</Link>;
}
