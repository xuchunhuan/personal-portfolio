import Avatar from "./Avatar";
import { useState, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Globe } from "lucide-react";
import { profile } from "./content";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./hero.css";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Shanghai",
  hour: "2-digit",
  minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="city">
      <Globe size={18} strokeWidth={1.5} /> Xiamen, CN <time>{time}</time>
    </span>
  );
}

function Star() {
  return (
    <svg className="star" viewBox="-24 -24 48 48" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${30 * i})`}
          stroke="currentColor"
          strokeWidth="5"
          d="M0-24V24"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" aria-label="Ava Xu">
      <div className="wrap stage">
        <h1 className="greeting" aria-label="Hi, I’m Ava Xu">
          <svg
            viewBox="0 0 1500 200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <text
              x="-10"
              y="168"
              textLength="1510"
              lengthAdjust="spacingAndGlyphs"
            >
              HI, I’M AVA XU
            </text>
          </svg>
        </h1>
        <Avatar src={profile.avatar} />
        <div className="specialties">
          <Star />
          <div>
            UI/UX Designer
            <br />
            AI Visual Artist
            <br />
            &amp; Motion Designer
          </div>
        </div>
        <div className="talk-position">
          <a className="talk" href="#contact">
            Let’s Talk <ArrowUpRight strokeWidth={2} />
          </a>
        </div>
      </div>
      <div className="wrap hero-foot">
        <LocalTime />
        <a href="#work" className="explore">
          <ArrowDown size={18} /> Scroll to explore
        </a>
        <span className="edition">Portfolio © {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
