import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Github,
  Linkedin,
  MonitorPlay,
  Video,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";
import { projects, filters, ventures, type Project, type ProjectLinks } from "./content";
const buttons = [
  ["demo", "Live Demo", MonitorPlay],
  ["github", "View Source Code", Github],
  ["video", "Watch Demo", Video],
  ["linkedin", "View LinkedIn", Linkedin],
  ["documentation", "Read Documentation", FileText],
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
export function Resources({ links }: { links: ProjectLinks }) {
  return (
    <div className="resources">
      {buttons.map(
        ([id, label, Icon]) =>
          validLink(links[id]) && (
            <a key={id} href={links[id]} target="_blank" rel="noopener noreferrer">
              <Icon size={17} />
              {label}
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
export function CaseStudy({ project: p }: { project: Project }) {
  return (
    <>
      <Art project={p} />
      <div className="info">
        <small>{[p.year, p.category, ...p.tags, p.status].filter(Boolean).join(" · ")}</small>
        <h3>{p.name}</h3>
        <h4>{p.description}</h4>
        <p>{p.story}</p>
        <b>{p.role}</b>
        {p.technologies.length > 0 && <p>{p.technologies.join(" · ")}</p>}
        {p.result && <small>{p.result}</small>}
        <Resources links={p.links} />
      </div>
    </>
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
export default function Vault({ open }: { open: (i: number) => void }) {
  const [filter, setFilter] = useState("All"),
    [expanded, setExpanded] = useState(false);
  const list = projects.filter(
    (p) => filter === "All" || p.category === filter || p.tags.includes(filter),
  );
  return (
    <>
      <div className="tabs filters">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setExpanded(false);
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="vault" key={filter}>
        {list.slice(0, expanded ? list.length : 5).map((p, i) => (
          <motion.button
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            key={p.name}
            className="project"
            onClick={() => open(projects.indexOf(p))}
          >
            <Art project={p} />
            <div className="info">
              <small>{[p.year, p.category, p.status].filter(Boolean).join(" · ")}</small>
              <h3>
                {p.name}
                <ArrowUpRight />
              </h3>
              <p>{p.description}</p>
              <small>{p.role}</small>
              {i < 2 && (
                <div className="tech">
                  {p.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </div>
      {list.length > 5 && (
        <button className="secondary center" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Show fewer" : `View all ${list.length} projects`}
          <ChevronDown size={18} />
        </button>
      )}
    </>
  );
}
