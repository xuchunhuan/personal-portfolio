import { useState } from "react";
import { Plus, ArrowUp, ArrowUpRight } from "lucide-react";
import { profile, skills } from "./content";
import Avatar from "./Avatar";
import "./studio.css";

export function AboutIntro() {
  return (
    <div className="intro-bio">
      <i className="object cursor" aria-hidden="true" />
      <i className="object flower" aria-hidden="true" />
      <i className="object heart" aria-hidden="true" />
      <small>01 / 关于我</small>
      <h2 className="studio-title">About Me</h2>
      <p className="hi">
        你好，我是许春环 <span>Ava Xu</span>。
      </p>
      <p>{profile.bio}</p>
    </div>
  );
}

function Service({ skill, index, open, onToggle }) {
  const [cn, en, body, image] = skill;
  function track(e) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    e.currentTarget.style.setProperty("--drift", (x - 0.5) * 90 + "px");
  }
  return (
    <div className="service">
      <button
        aria-expanded={open}
        aria-controls={"skill-" + index}
        onClick={onToggle}
        onPointerMove={track}
      >
        <span className="ordinal">0{index + 1}</span>
        <span className="discipline">{en}</span>
        <span className="skill-cn">{cn}</span>
        <Plus strokeWidth={1.6} />
        {!open && (
          <img src={image} loading="lazy" className="skill-float" alt="" />
        )}
      </button>
      <div id={"skill-" + index} hidden={!open} className="skill-info">
        <p>{body}</p>
        <img loading="lazy" src={image} alt={cn} />
      </div>
    </div>
  );
}
export function Skills() {
  const [current, select] = useState(-1);
  return (
    <section id="skills">
      <div className="wrap">
        <small>03 / 专业能力</small>
        <h2 className="studio-title">What I Do</h2>
        {skills.map((skill, i) => (
          <Service
            key={skill[1]}
            index={i}
            skill={skill}
            open={current === i}
            onToggle={() => select(current === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  );
}

function Shapes() {
  return (
    <svg className="shapes" aria-hidden="true" viewBox="0 0 1000 100">
      <defs>
        <g id="petals">
          {[0, 45, 90, 135].map((angle) => (
            <rect
              key={angle}
              transform={`rotate(${angle} 50 50)`}
              x="29"
              y="0"
              width="42"
              height="100"
              rx="21"
            />
          ))}
        </g>
        <g id="pinch">
          <path d="M0 0Q50 0 50 50Q50 0 100 0V100Q50 100 50 50Q50 100 0 100Z" />
        </g>
        <g id="dots">
          {[25, 75].flatMap((x) =>
            [25, 75].map((y) => (
              <circle key={x + "-" + y} cx={x} cy={y} r="25" />
            )),
          )}
        </g>
      </defs>
      <use href="#pinch" fill="#bc9bff" />
      <use href="#petals" x="100" fill="#ff8b73" />
      <circle
        cx="250"
        cy="50"
        r="33"
        stroke="#f6f3eb"
        strokeWidth="34"
        fill="none"
      />
      <use href="#dots" x="300" fill="#f997ce" />
      <path d="M400 100L450 0L500 100Z" fill="#ffb945" />
      <use href="#petals" x="500" fill="#b89aff" />
      <path d="M600 0H650L700 50V100H650L600 50Z" fill="#f6f3eb" />
      <use href="#pinch" x="700" fill="#fc8d74" />
      <use href="#dots" x="800" fill="#be9aff" />
      <use href="#petals" x="900" fill="#fc9aca" />
    </svg>
  );
}
export function Contact({ children }) {
  return (
    <footer id="contact">
      <div className="wrap goodbye">
        <div>
          <small>04 / 联系我</small>
          <h2 className="studio-title">
            Let’s create
            <br />
            something<span>.</span>
          </h2>
          <a
            className="talk"
            href={"mailto:" + profile.email + "?subject=项目合作"}
          >
            Let’s Talk <ArrowUpRight />
          </a>
          {children}
        </div>
        <div className="farewell">
          <Avatar src={profile.avatar} />
          <i className="object hand" aria-hidden="true" />
        </div>
      </div>
      <div className="wrap credits">
        <span>© {new Date().getFullYear()} Ava Xu</span>
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </div>
      <Shapes />
    </footer>
  );
}
