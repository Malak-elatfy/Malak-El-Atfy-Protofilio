import { useState } from "react";
import {
  Flag,
  Award,
  Trophy,
  Wind,
  Bot,
  Orbit,
  Rocket as Launch,
  GraduationCap,
  BriefcaseBusiness,
  CodeXml,
  Satellite,
  Waves,
  Watch,
  Sparkles,
  FlaskConical,
  CircleDashed,
  ChevronLeft,
  ChevronRight,
  Network,
} from "lucide-react";
import { chapters, experience, trackNames, type YearPoint } from "./content";
import { ArrowUpRight, BrainCircuit, Cpu, Rocket } from "lucide-react";
import { projects, tracks, timeline, links } from "./content";
import { Art } from "./Projects";
export const icons = [BrainCircuit, Cpu, Rocket];
export function Milestone({
  year,
  index,
  open,
}: {
  year: number;
  index: number;
  open: (n: number) => void;
}) {
  const y = timeline[year];
  return (
    <div className="info">
      <small>
        {y.year} / {y.stage}
      </small>
      <h3>{y.milestones[index].title}</h3>
      <p>{y.milestones[index].category}</p>
      <h4>Skills from this year</h4>
      <p>{y.skills}</p>
      {y.experience && (
        <>
          <h4>Programs & experience</h4>
          <p>{y.experience}</p>
        </>
      )}
      {y.projects.length > 0 && <h4>Projects from {y.year}</h4>}
      {y.projects.map((i) => (
        <button className="mini" key={i} onClick={() => open(i)}>
          <Art project={projects[i]} />
          {projects[i].name}
          <ArrowUpRight size={18} />
        </button>
      ))}
    </div>
  );
}
const yearIcons = [Flag, Award, Trophy, Wind, Bot, Orbit, Launch];
const projectIcons = [Watch, Sparkles, Waves, Satellite, Wind, FlaskConical];
export default function Journey({
  open,
  focus,
  select,
  show,
}: {
  open: (i: number) => void;
  focus: number | null;
  select: (i: number) => void;
  show: (y: number, i: number) => void;
}) {
  const [year, setYear] = useState(timeline.length - 1);
  const y = timeline[year],
    chapter = chapters[y.year],
    YearIcon = yearIcons[year];
  function point(item: YearPoint) {
    if ("project" in item) {
      const i = item.project,
        p = projects[i],
        Icon = projectIcons[i] ?? CodeXml;
      return (
        <button className="point" key={"p" + i} onClick={() => open(i)}>
          <Icon />
          <span>
            {p.name}
            <small>
              {p.description} · {p.technologies.join(" / ")}
            </small>
          </span>
          <ArrowUpRight />
        </button>
      );
    }
    if ("award" in item) {
      const i = item.award,
        m = y.milestones[i];
      return (
        <button className="point" key={"a" + i} onClick={() => show(year, i)}>
          <Trophy />
          <span>
            {m.title}
            <small>{m.category}</small>
          </span>
          <ArrowUpRight />
        </button>
      );
    }
    const [group, i] = item.experience,
      [date, org, role, detail] = experience[group][i],
      Icon = group === 2 ? GraduationCap : BriefcaseBusiness;
    return (
      <details key={"e" + group + i}>
        <summary className="point">
          <Icon />
          <span>
            {org}
            <small>{role}</small>
          </span>
          <ChevronRight />
        </summary>
        <p>
          {date}
          {detail && ` · ${detail}`}
        </p>
      </details>
    );
  }
  return (
    <div className="atlas">
      <div className="yearRail" aria-label="Career years">
        {timeline.map(({ year: date, stage }, i) => {
          const Icon = yearIcons[i];
          return (
            <button key={date} title={stage} aria-pressed={year === i} onClick={() => setYear(i)}>
              <Icon />
              {date}
            </button>
          );
        })}
      </div>
      <div className="hub">
        <button aria-label="Previous year" disabled={!year} onClick={() => setYear(year - 1)}>
          <ChevronLeft />
        </button>
        <div aria-live="polite" key={year}>
          <small>
            <YearIcon />
            {y.year} / {y.stage}
          </small>
          <h3>{chapter.line}</h3>
        </div>
        <button
          aria-label="Next year"
          disabled={year === timeline.length - 1}
          onClick={() => setYear(year + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="mapBody" key={year}>
        <svg
          className="branches"
          viewBox="0 0 600 64"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {[100, 300, 500].map((x, i) => (
            <path
              key={i}
              className={"color" + i}
              d={`M300 1 C300 40 ${x} 18 ${x} 64`}
              stroke="var(--tone)"
              opacity={chapter.lanes[i].length ? 1 : 0.25}
              pathLength="1"
            />
          ))}
        </svg>
        <div className="lanes">
          {chapter.lanes.map((items, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className={`lane color${i} ${items.length ? "" : "quiet"}`}
                data-active={focus === i}
                id={"path-" + i}
              >
                <button className="laneTitle" aria-pressed={focus === i} onClick={() => select(i)}>
                  <Icon />
                  {trackNames[i]}
                </button>
                {items.length ? (
                  items.map(point)
                ) : (
                  <p>
                    <CircleDashed size={18} />
                    {year === 0 ? "Starting Point" : "No documented activity in " + y.year}
                  </p>
                )}
                {focus === i && (
                  <details className="roadmap" open={items.length > 0}>
                    <summary>Skill path · All years</summary>
                    {tracks[i].map((step, k) => (
                      <button key={step} onClick={() => open(links[i][k])}>
                        {step}
                        <ArrowUpRight size={14} />
                      </button>
                    ))}
                  </details>
                )}
              </div>
            );
          })}
        </div>
        {chapter.shared.length > 0 && (
          <div className="shared">
            <h4>
              <Network size={18} />
              Across disciplines · {y.year}
            </h4>
            {chapter.shared.map(point)}
          </div>
        )}
      </div>
    </div>
  );
}
