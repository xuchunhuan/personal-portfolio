import { useLayoutEffect } from "react";

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const modules = [
  "header .bar",
  "#home video",
  ".intro > *",
  "#home .controls",
  "main > .block",
  "#contact",
  ".case-study > *",
  ".detail > *",
].join(", ");

// Stagger only modules that enter together. Each module is observed once.
export default function usePageEntrance(page) {
  useLayoutEffect(() => {
    if (motion.matches) return;
    const elements = Array.from(document.querySelectorAll(modules));
    const animations = [];
    let disposed = false;
    for (const el of elements) el.setAttribute("data-enter-pending", "");

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter(
          ({ target, isIntersecting, intersectionRatio }) =>
            isIntersecting &&
            intersectionRatio >= 0.1 &&
            target.hasAttribute("data-enter-pending"),
        );
        entering.forEach(({ target: el }, index) => {
          observer.unobserve(el);
          animate(el, index);
        });
      },
      { threshold: 0.1 },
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
      const animation = el.animate(
        [
          { opacity: 0, translate: "0 12px" },
          { opacity: 1, translate: "0 0" },
        ],
        {
          duration: 400,
          delay: index * 75,
          easing: "ease-out",
          fill: "backwards",
        },
      );
      animations.push(animation);
      animation.onfinish = () => el.dispatchEvent(new Event("module-visible"));
    }
    if (document.readyState === "complete") observeModules();
    else window.addEventListener("load", observeModules, { once: true });
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("load", observeModules);
      for (const animation of animations) animation.cancel();
      for (const el of elements) el.removeAttribute("data-enter-pending");
    };
  }, [page]);
}
