import { useState, type CSSProperties } from "react";
import {
  Activity,
  ArrowUpRight,
  Check,
  Gem,
  Compass,
  Trophy,
  Presentation,
  ArrowLeft,
  Layers,
  FileText,
  Github,
  Linkedin,
  MonitorPlay,
  Video,
  ArrowRight,
} from "lucide-react";
import ProjectSignature from "./ProjectSignature";
import "./vault.css";
import { motion, useReducedMotion } from "motion/react";
import { projects, filters, ventures, type Project, type ProjectLinks } from "./content";
const buttons = [
  ["demo", "Live Demo", MonitorPlay],
  ["github", "View Source Code", Github],
  ["video", "Watch Demo", Video],
  ["linkedin", "View LinkedIn", Linkedin],
  ["documentation", "Read Documentation", FileText],
  ["pitch", "Pitch Deck", Presentation],
] as const;
export function validLink(link?: string) {
  if (!link || !/^https?:\/\//i.test(link)) return false;
  try {
    const u = new URL(link);
    return Boolean(u.hostname && !u.username && !u.password);
  } catch {
    return false;
  }
}
export function Resources({ links, demoLabel }: { links: ProjectLinks; demoLabel?: string }) {
  return (
    <div className="resources">
      {buttons.map(
        ([id, label, Icon]) =>
          validLink(links[id]) && (
            <a key={id} href={links[id]} target="_blank" rel="noopener noreferrer">
              <Icon size={17} />
              {id === "demo" && demoLabel ? demoLabel : label}
            </a>
          ),
      )}
    </div>
  );
}
export function Art({ project }: { project: Project }) {
  return project.cover ? (
    <img loading="lazy" className="projectart" src={project.cover} alt="" />
  ) : (
    <div className="medical">
      <Activity size={80} />
    </div>
  );
}
export function Lab() {
  const [index, select] = useState(0);
  const { id, model, flow } = ventures[index],
    v = projects[id];
  return (
    <>
      <div className="tabs">
        {ventures.map(({ id }, i) => (
          <button key={id} aria-pressed={index === i} onClick={() => select(i)}>
            {projects[id].name}
          </button>
        ))}
      </div>
      <article key={id}>
        <Art project={v} />
        <div>
          <small>
            {v.role} · {v.status}
          </small>
          <h3>{v.description}</h3>
          <p>{v.story}</p>
          <div className="architecture">
            {flow.map((f, i) => (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.16 }}
                key={f}
              >
                {i > 0 && <ArrowRight size={16} />}
                {f}
              </motion.span>
            ))}
          </div>
          <h4>Business model</h4>
          <p>{model}</p>
          <small>{v.technologies.join(" · ")}</small>
          <Resources links={v.links} />
        </div>
      </article>
    </>
  );
}
function styleFor(p: Project) {
  return { "--accent": p.accent } as CSSProperties;
}
function Cover({ p }: { p: Project }) {
  return p.feature?.cover ? (
    <img className="projectart" alt="" src={p.feature.cover} loading="lazy" />
  ) : (
    <Art project={p} />
  );
}
function Quest({ p }: { p: Project }) {
  const [step, choose] = useState(0),
    [seen, visit] = useState(new Set([0]));
  const nodes = p.study!;
  return (
    <div className="quest">
      <div className="questHead">
        <b>
          <Gem /> Quest map
        </b>
        <small aria-live="polite">
          {seen.size} / {nodes.length} discovered
        </small>
      </div>
      <p>Explore the case study. This map is part of the portfolio, not a game screen from FIKR.</p>
      <progress value={seen.size} max={nodes.length} aria-label="Quest progress" />
      <div className="questPath">
        {nodes.map(([title], i) => {
          const Icon = seen.has(i) ? Check : [Compass, Gem, Trophy][i];
          return (
            <button
              key={title}
              aria-pressed={i === step}
              onClick={() => {
                choose(i);
                visit((old) => new Set(old).add(i));
              }}
            >
              <Icon />
              {title}
            </button>
          );
        })}
      </div>
      <div key={step} className="questText">
        <h4>{nodes[step][0]}</h4>
        <p>{nodes[step][1]}</p>
      </div>
      {seen.size === nodes.length && (
        <strong className="questWin">
          <Trophy />
          Portfolio badge · FIKR explorer
        </strong>
      )}
    </div>
  );
}
function Venture({ p }: { p: Project }) {
  const ai = p.signature === "radar";
  const venture = ventures.find((v) => projects[v.id] === p)!;
  return (
    <>
      <div className="systemFlow">
        <h4>
          {ai ? "AI validation engine" : "Embedded architecture"} ·{" "}
          {ai ? "Product flow" : "Design schematic"}
        </h4>
        <div>
          {venture.flow.map((step, i) => (
            <span key={step}>
              {i > 0 && <ArrowRight />}
              {step}
            </span>
          ))}
        </div>
      </div>
      {ai && (
        <div className="engine">
          <div>
            <small>API layer</small>
            <b>{p.technologies[3]}</b>
          </div>
          <div>
            <small>Retrieval</small>
            <b>{p.technologies.slice(0, 3).join(" · ")}</b>
          </div>
          <div>
            <small>Model interface</small>
            <b>{p.technologies[4]}</b>
          </div>
        </div>
      )}
      <div className="studyGrid">
        {p.study?.map(([name, text]) => (
          <div key={name}>
            <h4>{name}</h4>
            <p>{text}</p>
          </div>
        ))}
        <div>
          <h4>Business model · Assumptions</h4>
          <p>{venture.model}</p>
        </div>
      </div>
    </>
  );
}
export function CaseStudy({ project: p, close }: { project: Project; close: () => void }) {
  const reduced = useReducedMotion(),
    title = p.feature?.title ?? p.name;
  return (
    <div className={"study study-" + p.signature} style={styleFor(p)}>
      {!reduced && (
        <div className="studyIntro" aria-hidden="true">
          <ProjectSignature project={p} />
          <b>{title}</b>
        </div>
      )}
      <div className="studyBanner">
        <Cover p={p} />
        <div>
          <ProjectSignature project={p} />
          <small>{[p.year, p.category, ...p.tags].filter(Boolean).join(" / ")}</small>
          <h3>{title}</h3>
          <p>{p.description}</p>
        </div>
      </div>
      <div className="studyBody">
        {p.feature && (
          <small className="illustrationNote">
            {p.signature === "shield"
              ? "Concept illustration · Not a hardware photograph"
              : "Portfolio illustration · Not a product screenshot"}
          </small>
        )}
        {p.alias && <p className="projectAlias">{p.alias}</p>}
        <Resources
          links={p.links}
          demoLabel={
            p.signature === "ripple"
              ? "Explore NUN"
              : p.links.demo?.includes("drive.google.com")
                ? "View Demo"
                : undefined
          }
        />
        <div className="facts">
          {p.role && (
            <div>
              <small>Role</small>
              <b>{p.role}</b>
            </div>
          )}
          <div>
            <small>Status</small>
            <b>{p.status}</b>
          </div>
        </div>
        {p.signature === "crystal" ? (
          <Quest p={p} />
        ) : p.feature ? (
          <Venture p={p} />
        ) : (
          <p>{p.story}</p>
        )}
        {p.signature !== "radar" && !!p.technologies.length && (
          <div className="stack">
            <h4>{p.signature === "shield" ? "Hardware & connectivity" : "Tools & methods"}</h4>
            <div>
              {p.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        )}
        {p.result && (
          <div className="outcome">
            <Trophy />
            {p.result}
          </div>
        )}
        {p.media && (
          <a href={p.media} className="studyMedia" target="_blank" rel="noopener noreferrer">
            <img loading="lazy" src={p.media} alt={p.name + " · Project visual"} />
            <span>
              View full image <ArrowUpRight size={16} />
            </span>
          </a>
        )}
        <button className="return" onClick={close}>
          <ArrowLeft size={18} />
          Back to gallery
        </button>
      </div>
    </div>
  );
}
const ordered = [...projects].sort((a, b) => (a.feature?.rank ?? 99) - (b.feature?.rank ?? 99));
export default function Vault({
  open,
  visited,
}: {
  open: (i: number) => void;
  visited: Set<number>;
}) {
  const [filter, setFilter] = useState("All");
  const reduced = useReducedMotion();
  const list = ordered.filter(
    (p) => filter === "All" || p.category === filter || p.tags.includes(filter),
  );
  function card(p: Project, i: number) {
    const id = projects.indexOf(p);
    return (
      <motion.button
        key={p.name}
        className={"artifact " + p.signature}
        style={styleFor(p)}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: Math.min(i, 5) * 0.045 }}
        aria-label={`Explore ${p.name} · ${p.description} · ${p.status}`}
        aria-haspopup="dialog"
        onClick={(e) => {
          if (!reduced)
            e.currentTarget.animate([{ scale: 1 }, { scale: 1.045 }, { scale: 1 }], {
              duration: 410,
            });
          open(id);
        }}
      >
        <Cover p={p} />
        <span className="dust" />
        <span className="artifactTop">
          <ProjectSignature project={p} />
          <span>{p.category}</span>
          {p.year && <time>{p.year}</time>}
        </span>
        <span className="artifactContent">
          <strong>{p.feature?.title ?? p.name}</strong>
          <span>{p.description}</span>
          <span className="artifactFoot">
            <span>
              Explore Project <ArrowUpRight size={16} />
            </span>
            <small>
              {visited.has(id) && <Check size={14} />}
              {p.status}
            </small>
          </span>
        </span>
      </motion.button>
    );
  }
  return (
    <div className="collection">
      <div className="vaultTitle">
        <div>
          <div className="label">04 / Projects</div>
          <h2>Project Vault</h2>
        </div>
        <div className="discovery" aria-live="polite">
          <Compass />
          <div>
            <b>
              {visited.size} / {projects.length}
            </b>{" "}
            discovered
            <progress aria-label="Projects discovered" value={visited.size} max={projects.length} />
          </div>
        </div>
      </div>
      <div className="vaultFilters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div key={filter}>
        {filter === "All" && (
          <div className="highlights">{list.filter((p) => p.feature).map(card)}</div>
        )}
        <div className="archiveHeading">
          <Layers size={18} />
          {filter === "All" ? "More projects" : filter}
          <span />
          {filter === "All" ? list.filter((p) => !p.feature).length : list.length}
        </div>
        <div className="archive">
          {list.filter((p) => filter !== "All" || !p.feature).map(card)}
        </div>
      </div>
    </div>
  );
}
