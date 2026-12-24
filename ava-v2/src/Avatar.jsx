import { useEffect, useRef } from "react";
import { createFace } from "./face";

function eyelid(t, close, hold, open) {
  if (t < 0 || t >= close + hold + open) return 0;
  const amount = Math.min(1, t / close, (close + hold + open - t) / open);
  return amount * amount * (3 - 2 * amount);
}

export default function Avatar({ src }) {
  const root = useRef(null);
  const photo = useRef(null);
  const surface = useRef(null);
  const wink = useRef(null);
  useEffect(() => {
    const button = root.current,
      canvas = surface.current,
      image = photo.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let face,
      dead = false,
      visible = false,
      frame,
      last = 0;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      aimX = 0,
      aimY = 0;
    let nextBlink = performance.now() + 2500,
      winkTime = -Infinity;
    function look(e) {
      if (!visible || reduced.matches || e.pointerType === "touch") return;
      const r = button.getBoundingClientRect();
      aimX = Math.tanh(
        (e.clientX - r.left - r.width * 0.53) / (innerWidth * 0.235),
      );
      aimY = Math.tanh(
        (e.clientY - r.top - r.height * 0.62) / (innerHeight * 0.28),
      );
    }
    function reset() {
      aimX = aimY = 0;
    }
    function draw(now) {
      const dt = Math.min(60, Math.max(0, now - last));
      last = now;
      const eyes = 1 - Math.exp(-dt / 58),
        head = 1 - Math.exp(-dt / 165);
      x += (aimX - x) * eyes;
      y += (aimY - y) * eyes;
      tx += (x - tx) * head;
      ty += (y - ty) * head;
      const age = now - nextBlink;
      const blink = reduced.matches ? 0 : eyelid(age, 80, 32, 145);
      if (age > 257) nextBlink = now + 2800 + Math.random() * 3000;
      const closing = eyelid(now - winkTime, 120, 145, 230);
      const breath = reduced.matches ? 0 : Math.sin((now * Math.PI) / 2150);
      face.draw(x, y, tx, ty, breath, blink, closing);
      button.dataset.rendered = "true";
      if (!reduced.matches || now - winkTime < 510)
        frame = requestAnimationFrame(draw);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        reset();
        x = y = tx = ty = 0;
      }
      if (visible && !document.hidden && face)
        frame = requestAnimationFrame(draw);
    }
    wink.current = () => {
      const now = performance.now();
      if (now - winkTime < 510) return;
      winkTime = now;
      nextBlink = now + 3200 + Math.random() * 2100;
      update();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
      update();
    });
    observer.observe(button);
    function init() {
      if (dead) return;
      try {
        face = createFace(canvas, image);
        update();
      } catch (error) {
        console.warn("Avatar fallback", error);
      }
    }
    function lost(e) {
      e.preventDefault();
      cancelAnimationFrame(frame);
      delete button.dataset.rendered;
      face = null;
    }
    image
      .decode()
      .then(init)
      .catch(() => {});
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", init);
    window.addEventListener("pointermove", look, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      face?.dispose();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", init);
      window.removeEventListener("pointermove", look);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
    };
  }, [src]);
  return (
    <button
      ref={root}
      className="avatar"
      aria-label="让 Ava 眨一下眼"
      onClick={() => wink.current?.()}
    >
      <span>
        <img ref={photo} src={src} fetchPriority="high" alt="Ava 的 3D 头像" />
        <canvas ref={surface} width="1024" height="1024" aria-hidden="true" />
      </span>
    </button>
  );
}
