import usePageEntrance from "./usePageEntrance";
import GoalMotion from "./GoalMotion";
import React, { useLayoutEffect, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useLocation,
  Navigate,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  ArrowDown,
  Pause,
  Play,
  Menu,
  X,
  PanelsTopLeft,
  Aperture,
  Orbit,
  Copy,
  ChevronDown,
} from "lucide-react";
import {
  profile as p,
  jobs,
  earlyJobs,
  sections,
  works,
  skills,
} from "./content";
import "./style.css";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const icons = [PanelsTopLeft, Aperture, Orbit];

function Logo() {
  return (
    <a className="logo" href="/#home">
      <svg
        width="43"
        height="30"
        viewBox="0 0 43 30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M1 28 16 2h8L9 28zm12 0L28 2h8l-6 10 12 16H32l-7-10-5 10z" />
      </svg>
      {p.name}
    </a>
  );
}

function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    function update() {
      setSolid(scrollY > 45);
      setActive(
        sections
          .filter(
            ([id]) =>
              document.getElementById(id).getBoundingClientRect().top <=
              innerHeight * 0.45,
          )
          .at(-1)?.[0],
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={solid || open ? "solid" : ""}>
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) setOpen(false);
        }}
      >
        <Logo />
        <nav className={open ? "open" : ""}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={id === active ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="status">
          <i />
          {p.status}
        </a>
        <button
          className="menu"
          aria-label="导航菜单"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = video.current;
    function move() {
      el.style.transform = reduced.matches
        ? "none"
        : "translateY(" + Math.min(scrollY, innerHeight) * 0.17 + "px)";
    }
    move();
    window.addEventListener("scroll", move);
    return () => window.removeEventListener("scroll", move);
  }, []);
  return (
    <section id="home">
      <video
        ref={video}
        muted
        loop
        playsInline
        autoPlay={!reduced.matches}
        poster={p.poster}
        src={p.video}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) =>
          setProgress(e.target.currentTime / e.target.duration || 0)
        }
      />
      <div className="intro">
        <div className="hello">Hi, I’m {p.name}</div>
        <h1>{p.title}</h1>
        <div className="roles">
          {p.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
      </div>
      <div className="wrap controls">
        <button
          className="play"
          aria-label={playing ? "暂停背景视频" : "播放背景视频"}
          onClick={() =>
            playing ? video.current.pause() : video.current.play()
          }
        >
          <span>
            {playing ? (
              <Pause size={15} fill="currentColor" />
            ) : (
              <Play size={15} fill="currentColor" />
            )}
          </span>
          <b>Showreel</b>
          <em>
            <u style={{ width: progress * 100 + "%" }} />
          </em>
        </button>
        <a className="scroll" href="#about">
          Scroll down
          <ArrowDown size={17} />
        </a>
        <a className="cta" href="#contact">
          联系我 <ArrowUpRight size={20} />
        </a>
      </div>
    </section>
  );
}

function Channels() {
  const [copy, setCopy] = useState("微信同号");
  return (
    <div className="channels">
      <a href={"mailto:" + p.email}>
        {p.email} <ArrowUpRight size={17} />
      </a>
      <a href={"tel:" + p.phone}>{p.phone}</a>
      <button
        aria-label={"复制微信号 " + p.phone}
        title="复制微信号"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(p.phone);
            setCopy("已复制");
          } catch {
            setCopy("请手动复制");
          }
          setTimeout(() => setCopy("微信同号"), 2000);
        }}
      >
        {copy} <Copy size={15} />
      </button>
    </div>
  );
}

function JobList({ entries }) {
  return (
    <ul className="jobs">
      {entries.map(([company, dates, role, affiliation]) => (
        <li key={company}>
          <h4>
            {company}
            {affiliation && <span>（{affiliation}）</span>}
          </h4>
          <span className="dates">{dates}</span>
          <p>{role}</p>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <section id="about" className="wrap block">
      <div className="about">
        <img src={p.portrait} alt="" />
        <div>
          <small>01 / About me</small>
          <h2>
            {p.chineseName} <span>{p.name}</span>
          </h2>
          <p>{p.bio}</p>
          <dl>
            <div>
              <dt>出生年月</dt>
              <dd>{p.birth}</dd>
            </div>
            <div>
              <dt>毕业院校</dt>
              <dd>{p.school}</dd>
            </div>
          </dl>
          <Channels />
        </div>
      </div>
      <div className="experience">
        <h3>工作经历</h3>
        <div>
          <JobList entries={jobs} />
          <details>
            <summary>
              早年经历 · 2015 – 2017 <ChevronDown size={16} />
            </summary>
            <JobList entries={earlyJobs} />
          </details>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="wrap block">
      <small>02 / Selected work</small>
      <h2>{sections[2][1]}</h2>
      <div className="projects">
        {works.map((w) => (
          <Link className={w.layout} key={w.id} to={"/work/" + w.id}>
            <div className="cover" data-category={w.category}>
              <img loading="lazy" src={w.image} alt={w.name} />
            </div>
            <div className="caption">
              <h3>{w.category}</h3>
              {w.layout !== "compact" && <span>{w.name}</span>}
              <ArrowUpRight />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap block">
      <small>03 / Expertise</small>
      <h2>{sections[3][1]}</h2>
      <div className="cards">
        {skills.map(([title, en, body], i) => {
          const Icon = icons[i];
          return (
            <article key={title}>
              <Icon size={38} strokeWidth={1.2} />
              <small>{en}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <small>04 / {sections[4][1]}</small>
        <h2>Let’s talk.</h2>
        <Channels />
        <a className="cta" href={"mailto:" + p.email + "?subject=项目合作"}>
          邮件留言 <ArrowUpRight size={19} />
        </a>
        <div className="bottom">
          © {new Date().getFullYear()} {p.name}
          {p.socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
          ))}
          <a href="#home" aria-label="返回顶部">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  useLayoutEffect(() => {
    document
      .getElementById(location.hash.slice(1) || "home")
      ?.scrollIntoView({ behavior: "instant" });
  }, []);
  usePageEntrance("home");
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}

function Detail() {
  const { id } = useParams();
  const { hash } = useLocation();
  const w = works.find((item) => item.id === id);
  useLayoutEffect(() => {
    const target = hash === "#goals" && document.getElementById("goals");
    if (target) target.scrollIntoView({ block: "center", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [id, hash]);
  usePageEntrance(id);
  if (!w) return <Navigate replace to="/#work" />;
  if (w.slides) {
    return (
      <main className="case-study" aria-label={w.name}>
        <div className="case-nav">
          <Link to="/#work">
            <ArrowLeft size={18} />
            精选作品
          </Link>
          <span>{w.name}</span>
        </div>
        {w.slides.map((slide, index) => (
          <div
            className="case-slide"
            id={slide.src === "/media/75-soft/03.png" ? "goals" : undefined}
            key={slide.src}
          >
            <img {...slide} alt={`${w.name} · 第 ${index + 1} 页`} />
            {slide.src === "/media/75-soft/03.png" && <GoalMotion />}
          </div>
        ))}
        <div className="case-nav">
          <Link to="/#work">
            <ArrowLeft size={18} />
            精选作品
          </Link>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            返回顶部 <ArrowUp size={18} />
          </button>
        </div>
      </main>
    );
  }
  return (
    <main className="wrap detail">
      <Link to="/#work">
        <ArrowLeft size={18} />
        精选作品
      </Link>
      <h1>{w.name}</h1>
      <small>
        {w.type}
        {w.year && " / " + w.year}
      </small>
      <p>{w.description}</p>
      <img src={w.image} alt={w.name} />
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:id" element={<Detail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>,
);
