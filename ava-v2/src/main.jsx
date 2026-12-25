import { BackToProjects } from "./ProjectLink";
import usePageEntrance from "./usePageEntrance";
import GoalMotion from "./GoalMotion";
import React, { useLayoutEffect, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
  Navigate,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowUp,
  Menu,
  X,
  Copy,
  ChevronDown,
} from "lucide-react";
import { profile as p, jobs, earlyJobs, sections, works } from "./content";
import "./style.css";
import { AboutIntro, Skills, Contact } from "./Studio";
import Hero from "./Hero";
import { Gallery, Projects } from "./Showcase";

const navLabels = {
  about: "About",
  work: "Work",
  skills: "Skills",
  contact: "Contact",
};

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Ava Xu 首页">
      <svg viewBox="0 0 108 36" fill="currentColor" aria-hidden="true">
        <path d="M0 34 15 2h11l15 32H29l-8.5-20L12 34zm31-32h12l8.5 20L60 2h12L57 34H46zm31 32L77 2h11l15 32H91l-8.5-20L74 34z" />
        <circle cx="20.5" cy="30" r="4" />
        <circle cx="82.5" cy="30" r="4" />
      </svg>
      <sup>✳</sup>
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
          {sections.slice(1).map(([id]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={id === active ? "location" : undefined}
            >
              {navLabels[id]}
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
      <AboutIntro />
      <details className="resume">
        <summary>
          <span>查看完整履历</span>
          <span>收起履历</span>
          <ChevronDown size={18} />
        </summary>
        <div className="resume-meta">
          <span>出生年月　{p.birth}</span>
          <span>毕业院校　{p.school}</span>
          <Channels />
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
      </details>
    </section>
  );
}

function Home() {
  const [saved] = useState(() => history.state?.portfolio);
  useLayoutEffect(() => {
    if (saved) {
      document.querySelectorAll("#about details").forEach((el, i) => {
        el.open = saved.expanded[i];
      });
      window.scrollTo({ top: saved.y, behavior: "instant" });
      return;
    }
    document
      .getElementById(location.hash.slice(1) || "home")
      ?.scrollIntoView({ behavior: "instant" });
  }, []);
  usePageEntrance("home", { restored: !!saved });
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Projects />
        <Skills />
      </main>
      <Contact>
        <Channels />
      </Contact>
    </>
  );
}

function Detail() {
  const { id } = useParams();
  const { hash, state } = useLocation();
  const w = works.find((item) => item.id === id);
  useLayoutEffect(() => {
    const target = hash === "#goals" && document.getElementById("goals");
    if (target) target.scrollIntoView({ block: "center", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [id, hash]);
  usePageEntrance(id, { fromProjects: state?.fromProjects });
  if (!w) return <Navigate replace to="/#work" />;
  if (w.slides) {
    return (
      <main className="case-study" aria-label={w.name}>
        <div className="case-nav">
          <BackToProjects>
            <ArrowLeft size={18} />
            精选作品
          </BackToProjects>
          <span>{w.name}</span>
        </div>
        {w.slides.map((slide, index) => (
          <div
            className="case-slide"
            id={slide.src === "/media/75-soft/03.png" ? "goals" : undefined}
            key={slide.src}
          >
            <img data-project-cover={index === 0 ? "" : undefined} {...slide} alt={`${w.name} · 第 ${index + 1} 页`} />
            {slide.src === "/media/75-soft/03.png" && <GoalMotion />}
          </div>
        ))}
        <div className="case-nav">
          <BackToProjects>
            <ArrowLeft size={18} />
            精选作品
          </BackToProjects>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            返回顶部 <ArrowUp size={18} />
          </button>
        </div>
      </main>
    );
  }
  return (
    <main className="wrap detail">
      <BackToProjects>
        <ArrowLeft size={18} />
        精选作品
      </BackToProjects>
      <h1>{w.name}</h1>
      <small>
        {w.type}
        {w.year && " / " + w.year}
      </small>
      <p>{w.description}</p>
      <img data-project-cover="" src={w.image} alt={w.name} />
    </main>
  );
}

history.scrollRestoration = "manual";
createRoot(document.getElementById("root")).render(
  <BrowserRouter useTransitions={false}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work/:id" element={<Detail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>,
);
