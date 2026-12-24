import { useEffect, useRef } from "react";

const base = "/media/dumbbell/";

// The export contains only full-size transparent bitmap layers.
// Keep the original in/out points, including the two-frame holds.
async function loadSequence(signal) {
  const response = await fetch(base + "data.json", { signal });
  if (!response.ok) throw new Error("Animation data unavailable");
  const data = await response.json();
  const images = new Map();
  await Promise.all(
    data.assets.map(async (asset) => {
      const image = new Image();
      image.src = base + asset.u + asset.p;
      await image.decode();
      images.set(asset.id, image);
    }),
  );
  return { data, images };
}

// Coordinates are in the original 1920 × 1080 design space.
// Restore only the part of the first card behind the baked-in figure.
function paintCard(ctx) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(226, 322);
  ctx.lineTo(443, 322);
  ctx.lineTo(443, 398);
  ctx.lineTo(407, 816);
  ctx.lineTo(140, 816);
  ctx.lineTo(140, 472);
  ctx.lineTo(226, 418);
  ctx.closePath();
  ctx.clip();
  const bg = ctx.createLinearGradient(0, 325, 0, 815);
  bg.addColorStop(0, "#fcdbea");
  bg.addColorStop(1, "#fce7f1");
  ctx.fillStyle = bg;
  ctx.fillRect(130, 318, 330, 510);
  ctx.transform(1, 0, -0.134, 1, 184, 368);
  ctx.fillStyle = "#fceef4";
  ctx.shadowColor = "rgba(95,35,59,.16)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 11;
  ctx.fillRect(-8, -8, 308, 540);
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#cdebfc";
  ctx.fillRect(0, 0, 292, 530);
  ctx.restore();
}

export default function Dumbbell() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    let sequence,
      visible = false,
      start,
      last,
      request;
    ctx.translate(-128, -310);
    function draw(now) {
      const { data, images } = sequence;
      start ??= now;
      const frame =
        data.ip + ((((now - start) * data.fr) / 1000) % (data.op - data.ip));
      const layer = data.layers.find(
        (item) => item.ip <= frame && frame < item.op,
      );
      if (layer && layer !== last) {
        last = layer;
        ctx.clearRect(128, 310, 360, 520);
        paintCard(ctx);
        ctx.save();
        ctx.shadowColor = "rgba(61,24,20,.18)";
        ctx.shadowBlur = 9;
        ctx.shadowOffsetY = 9;
        ctx.drawImage(images.get(layer.refId), 56, 327, 488, 488);
        ctx.restore();
      }
      request = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(request);
      if (motion.matches) {
        ctx.clearRect(128, 310, 360, 520);
        last = null;
      } else if (visible && sequence && !document.hidden) {
        start = undefined;
        request = requestAnimationFrame(draw);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    loadSequence(controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        sequence = result;
        sync();
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          console.warn("Using static artwork", error);
      });
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(request);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      width="360"
      height="520"
      className="dumbbell"
      aria-hidden="true"
    />
  );
}
