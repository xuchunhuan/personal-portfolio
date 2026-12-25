import { useLayoutEffect } from "react";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const modules = [
  "header .bar",
  ".greeting",
  "#home .avatar",
  ".specialties",
  ".talk-position",
  ".hero-foot",
  ".film-row",
  ".intro-bio",
  ".resume",
  "#work > small",
  "#work > h2",
  ".work-sheet",
  "#work .projects",
  "#skills small",
  "#skills .studio-title",
  ".service",
  ".goodbye",
  ".credits",
  ".shapes",
  ".case-study > *",
  ".detail > *",
].join(", ");

// Stagger only modules that enter together. Each module is observed once.
export default function usePageEntrance(page, { restored, fromProjects } = {}) {
  useLayoutEffect(() => {
    if (motion.matches) return;
    const elements = Array.from(document.querySelectorAll(modules)).filter(el => {
      if (restored) return el.getBoundingClientRect().top >= innerHeight;
      // Keep the shared cover and its surrounding content visible during capture.
      if (fromProjects) return el.matches(".case-slide") && !el.querySelector("[data-project-cover]");
      return true;
    });
    const animations = new Set();
    const home = page === "home";
    const threshold = home ? 0.025 : 0.1;
    let disposed = false;
    for (const el of elements) el.setAttribute("data-enter-pending", "");

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter(
          ({ target, isIntersecting, intersectionRatio }) =>
            isIntersecting &&
            intersectionRatio >= threshold &&
            target.hasAttribute("data-enter-pending"),
        );
        entering.forEach(({ target: el }, index) => {
          observer.unobserve(el);
          animate(el, index);
        });
      },
      { threshold },
    );

    async function observeModules() {
      // Client-side navigation doesn't fire a new window load event.
      const images = Array.from(
        document.querySelectorAll("main img:not([loading=lazy])"),
      );
      await Promise.allSettled([
        document.fonts.ready,
        ...images.map((img) => img.decode()),
      ]);
      if (disposed) return;
      for (const el of elements) observer.observe(el);
    }

    function animate(el, index) {
      el.removeAttribute("data-enter-pending");
      if (motion.matches) {
        el.dispatchEvent(new Event("module-visible"));
        return;
      }
      const section = home && !el.closest("header, #home");
      const heading = el.matches("h2, .intro-bio, .goodbye");
      const rise = section ? (heading ? 24 : 16) : 12;
      const animation = el.animate(
        [
          { opacity: 0, translate: `0 ${rise}px` },
          { opacity: 1, translate: "0 0" },
        ],
        {
          duration: section ? (heading ? 620 : 500) : 400,
          delay: section ? Math.min(index, 3) * 60 : index * 75,
          easing: section ? "cubic-bezier(.22,.72,.22,1)" : "ease-out",
          fill: "backwards",
        },
      );
      animations.add(animation);
      animation.onfinish = () => {
        animations.delete(animation);
        el.dispatchEvent(new Event("module-visible"));
      };
    }
    // The home layout reserves its media space. Don't block it on below-fold assets.
    if (home) elements.forEach((el) => observer.observe(el));
    else if (document.readyState === "complete") observeModules();
    else window.addEventListener("load", observeModules, { once: true });
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("load", observeModules);
      for (const animation of animations) animation.cancel();
      for (const el of elements) el.removeAttribute("data-enter-pending");
    };
  }, [page, restored, fromProjects]);
}
