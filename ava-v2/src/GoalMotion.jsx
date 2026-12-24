import { useEffect, useRef, useState } from "react";

// Positions in the original 1920 × 1080 artboard. Labels use the original artwork.
const goals = [
  {
    id: "lift",
    label: "哑铃",
    color: "#cdebfc",
    x: 184,
    y: 368,
    pose: [56, 327, 488],
    ticks: 36,
    hold: 2,
  },
  {
    id: "run",
    label: "慢跑",
    color: "#ffe4c5",
    x: 606,
    y: 314,
    pose: [495, 263, 470],
    ticks: 49,
    hold: 2,
  },
  {
    id: "knees",
    label: "高抬腿",
    color: "#ffbfc2",
    x: 1028,
    y: 368,
    pose: [915, 321, 498],
    ticks: 56,
    hold: 2,
  },
  {
    id: "yoga",
    label: "瑜伽伸展",
    color: "#ddf7c8",
    x: 1450,
    y: 314,
    pose: [1373, 321, 418],
    ticks: 110,
    hold: 1,
    columns: 10,
  },
];
// Original Lottie timelines are all 30 fps. Each sprite holds one or two ticks.
const fps = 30;
const media = matchMedia("(prefers-reduced-motion: reduce)");

function paint(ctx, goal, source, i) {
  ctx.clearRect(0, 0, 640, 640);
  const columns = goal.columns ?? 5;
  const size = source.naturalWidth / columns;
  ctx.drawImage(
    source,
    (i % columns) * size,
    Math.floor(i / columns) * size,
    size,
    size,
    0,
    0,
    640,
    640,
  );
  if (goal.id === "run") ctx.clearRect(0, 0, 180, 120);
}

function Goal({ goal, index, source, visible }) {
  const ref = useRef(null);
  const [x, y, size] = goal.pose;
  const left = goal.x - 83,
    top = goal.y - 56;
  const touch = useRef(false);
  const hoverTimer = useRef(null);
  const loop = useRef(false);
  const [active, setActive] = useState(false);

  function play(repeat) {
    loop.current = repeat && !media.matches;
    setActive(true);
  }
  function finishRound() {
    clearTimeout(hoverTimer.current);
    loop.current = false;
  }
  useEffect(() => () => clearTimeout(hoverTimer.current), []);
  useEffect(() => {
    if (!visible) {
      finishRound();
      setActive(false);
    }
  }, [visible]);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    if (!active) {
      paint(ctx, goal, source, 0);
      return;
    }
    let request,
      previous = -1;
    let startTime = performance.now();
    let round = 0;
    let settling = false;
    function tick(now) {
      const elapsed = Math.max(0, now - startTime);
      const period = (goal.ticks * 1000) / fps;
      const currentRound = Math.floor(elapsed / period);
      const remainder = elapsed - round * period;
      if (currentRound > round && !settling) {
        if (loop.current) round = currentRound;
        else if (goal.id === "yoga" && !touch.current) settling = true;
        else {
          setActive(false);
          return;
        }
      }

      let tickIndex = Math.floor(((elapsed - round * period) * fps) / 1000);
      // The stretch ends on one leg. Retrace the pose to standing on exit.
      if (settling) {
        const progress = Math.min(1, (remainder - period) / 1100);
        if (progress >= 1) {
          if (loop.current) {
            settling = false;
            round = 0;
            startTime = now;
          } else {
            setActive(false);
            return;
          }
        }
        tickIndex = Math.round(
          ((goal.ticks - 1) * (1 + Math.cos(Math.PI * progress))) / 2,
        );
      }
      // The run sheet starts on pose 5. Its original final pose (slot 19)
      // lasts only one tick, so advance the remaining slots by one tick.
      const frame = Math.floor(
        (tickIndex + (goal.id === "run" && tickIndex >= 39 ? 1 : 0)) /
          goal.hold,
      );
      if (frame !== previous) {
        paint(ctx, goal, source, frame);
        previous = frame;
      }
      request = requestAnimationFrame(tick);
    }
    tick(startTime);
    return () => cancelAnimationFrame(request);
  }, [active, goal, source]);
  return (
    <button
      className={"goal-card" + (active ? " playing" : "")}
      style={{
        left: left / 19.2 + "%",
        top: top / 10.8 + "%",
        "--order": index,
      }}
      aria-label={goal.label}
      onPointerEnter={(e) => {
        clearTimeout(hoverTimer.current);
        touch.current = e.pointerType !== "mouse";
        if (!touch.current) {
          hoverTimer.current = setTimeout(() => play(true), 150);
        }
      }}
      onPointerCancel={finishRound}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") finishRound();
      }}
      onClick={(e) => {
        if (touch.current || e.detail === 0) play(false);
      }}
      onBlur={finishRound}
    >
      <svg viewBox="0 0 420 620" aria-hidden="true">
        <g transform="matrix(1 0 -.134 1 83 56)">
          <rect x="-8" y="-8" width="308" height="554" rx="20" fill="#fceef4" />
          <rect width="292" height="538" rx="12" fill={goal.color} />
        </g>
        <svg
          x="32"
          y="518"
          width="266"
          height="40"
          overflow="hidden"
          viewBox={`${left + 32} ${top + 518} 266 40`}
        >
          <image href="/media/75-soft/03.png" width="1920" height="1080" />
        </svg>
      </svg>
      <canvas
        ref={ref}
        width="640"
        height="640"
        style={{
          left: (x - left) / 4.2 + "%",
          top: (y - top) / 6.2 + "%",
          width: size / 4.2 + "%",
        }}
      />
    </button>
  );
}

export default function GoalMotion() {
  const host = useRef(null);
  const [images, setImages] = useState(null);
  const [entered, setEntered] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let disposed = false;
    const slide = host.current.closest(".case-slide");
    let revealed =
      !slide.hasAttribute("data-enter-pending") &&
      !slide.getAnimations().length;
    let inView = false;
    function reveal() {
      revealed = true;
      if (inView) setEntered(true);
    }
    slide.addEventListener("module-visible", reveal);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && revealed) setEntered(true);
      setVisible(entry.isIntersecting && !document.hidden);
    });
    observer.observe(host.current);
    const reset = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", reset);
    Promise.all(
      goals.map(async (goal) => {
        const image = new Image();
        image.src = "/media/goals/" + goal.id + "-sheet.webp";
        await image.decode();
        return image;
      }),
    )
      .then((result) => {
        if (!disposed) setImages(result);
      })
      .catch(() => {
        if (!disposed) setImages(false);
      });
    return () => {
      disposed = true;
      observer.disconnect();
      slide.removeEventListener("module-visible", reveal);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);
  return (
    <div
      ref={host}
      className={
        "goal-motion" +
        (entered ? " entered" : "") +
        (images === false ? " failed" : "")
      }
    >
      {images &&
        goals.map((goal, index) => (
          <Goal
            key={goal.id}
            goal={goal}
            index={index}
            source={images[index]}
            visible={visible}
          />
        ))}
    </div>
  );
}
