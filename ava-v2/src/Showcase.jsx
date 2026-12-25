import { ProjectLink } from "./ProjectLink";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { works } from "./content";
import "./showcase.css";

const projects = Object.fromEntries(works.map((w) => [w.id, w]));
const rows = [
  [["orbit"], ["pulse"], ["flux"], ["ip"], ["web"], ["icon"]],
  [
    ["web", "detail"],
    ["icon", "detail"],
    ["ip", "detail"],
    ["flux", "goals"],
    ["orbit", "detail"],
    ["pulse", "detail"],
  ],
];
const features = ["pulse", "flux", "web", "ip"];

function Artwork({ id, view = "cover" }) {
  const work = projects[id];
  if (view === "goals")
    return (
      <div className="art runner-art">
        <div />
      </div>
    );
  const src =
    id === "flux" && view === "wide" ? work.slides[0].src : work.image;
  return (
    <div className={`art art-${id} view-${view}`}>
      <img loading="lazy" src={src} alt="" />
    </div>
  );
}

function GalleryRow({ items }) {
  return (
    <div className="film-row">
      <div className="film-track">
        {[0, 1].map((copy) => (
          <div className="film-set" key={copy} aria-hidden={copy === 1}>
            {items.map(([id, view]) => (
              <Link
                key={id}
                to={"/work/" + id}
                tabIndex={copy === 1 ? -1 : 0}
                aria-label={projects[id].category + " · " + projects[id].name}
              >
                <Artwork id={id} view={view} />
                <span>
                  <ArrowUpRight size={22} />
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="film" aria-label="作品画廊">
      {rows.map((row, i) => (
        <GalleryRow key={i} items={row} />
      ))}
    </section>
  );
}

function Feature({ id, index }) {
  const work = projects[id];
  return (
    <ProjectLink
      to={"/work/" + id}
      className="work-sheet"
      style={{ "--index": index }}
    >
      <div className="sheet-title">
        <span className="ordinal">0{index + 1}</span>
        <h3>{work.category} Design</h3>
        <span className="sheet-name">{work.name}</span>
        <span className="sheet-link">
          View project <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="sheet-spread">
        <Artwork id={id} view="wide" />
        <Artwork id={id} view={id === "flux" ? "goals" : "detail"} />
      </div>
    </ProjectLink>
  );
}

export function Projects() {
  return (
    <section id="work" className="wrap block">
      <small>02 / 精选作品</small>
      <h2>Selected Work</h2>
      <div className="work-stack">
        {features.map((id, i) => (
          <Feature key={id} id={id} index={i} />
        ))}
      </div>
      <div className="projects">
        {works
          .filter((w) => w.layout === "compact")
          .map((w) => (
            <ProjectLink className="compact" key={w.id} to={"/work/" + w.id}>
              <div className="cover">
                <img loading="lazy" src={w.image} alt={w.name} />
              </div>
              <div className="caption">
                <h3>{w.category}</h3>
                <ArrowUpRight />
              </div>
            </ProjectLink>
          ))}
      </div>
    </section>
  );
}
