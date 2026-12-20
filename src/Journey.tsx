import { useRef, useState } from "react";
import {
  Flag,
  ZoomIn,
  X,
  Route,
  Layers3,
  PanelsTopLeft,
  GitBranch,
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
import { photos, chapters, experience, trackNames, type YearPoint } from "./content";
import { ArrowUpRight, BrainCircuit, Cpu, Rocket } from "lucide-react";
import { projects, tracks, timeline, links } from "./content";
import { Art } from "./Projects";
export const icons = [BrainCircuit, Cpu, Rocket];
export function Milestone({
  year,
  index,
  open,
  children,
}: {
  year: number;
  index: number;
  open: (n: number) => void;
  children?: React.ReactNode;
}) {
  const y = timeline[year];
  return (
    <div className="info">
      <small>
        {y.year} / {y.stage}
      </small>
      <h3>{y.milestones[index]?.title ?? y.stage}</h3>
      <p>{y.milestones[index]?.category ?? chapters[y.year].line}</p>
      {children}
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
  const [mode, setMode] = useState(0);
  const [year, setYear] = useState(timeline.length - 1);
  const y = timeline[year],
    chapter = chapters[y.year],
    YearIcon = yearIcons[year];
  function point(item: YearPoint) {
    if ("topic" in item)
      return (
        <button key={item.topic} className="point" onClick={() => show(year, -1)}>
          <CodeXml />
          <span>
            {item.topic}
            <small>{item.detail}</small>
          </span>
          <ArrowUpRight />
        </button>
      );
    if ("project" in item) {
      const i = item.project,
        p = projects[i],
        Icon = projectIcons[i] ?? CodeXml;
      return (
        <button className="point" key={"p" + i} onClick={() => open(i)}>
          <Icon />
          <span>
            {p.name}
            <small>{[p.description, p.technologies.join(" / ")].filter(Boolean).join(" · ")}</small>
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
      <div className="modes">
        {views.map(([label, Icon], i) => (
          <button key={label} aria-pressed={mode === i} onClick={() => setMode(i)}>
            <Icon />
            {label}
          </button>
        ))}
      </div>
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
      <Overview mode={mode} year={year} setYear={setYear} focus={focus} select={select} />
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
      {mode !== 4 && <Gallery year={year} />}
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
const views = [
  ["Orbit Timeline", Orbit],
  ["Parallel Tracks", GitBranch],
  ["Roadmap", Route],
  ["Tech Stack", Layers3],
  ["Milestone Cards", PanelsTopLeft],
] as const;
const album = timeline.flatMap(({ year }) =>
  photos[year].map(([src, alt]) => ({ year, src, alt })),
);
function Gallery({ year, full = false }: { year: number; full?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null),
    [index, setIndex] = useState(0);
  const current = album[index];
  function move(n: number) {
    setIndex((index + n + album.length) % album.length);
  }
  return (
    <div className={full ? "memories" : "evidence"}>
      {album
        .map((photo, i) => ({ photo, i }))
        .sort(
          (a, b) =>
            Number(b.photo.year === timeline[year].year) -
            Number(a.photo.year === timeline[year].year),
        )
        .map(
          ({ photo, i }) =>
            (full || photo.year === timeline[year].year) && (
              <button
                key={photo.src}
                className="memory"
                data-current={photo.year === timeline[year].year}
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                }}
              >
                <img src={photo.src} loading="lazy" alt={photo.alt} />
                <ZoomIn size={17} />
                {full && (
                  <span>
                    {photo.year}
                    <small>{photo.alt}</small>
                  </span>
                )}
              </button>
            ),
        )}
      <dialog
        className="viewer"
        ref={dialog}
        aria-label="Journey gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className="close"
            aria-label="Close photo"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <img src={current.src} alt={current.alt} />
          <footer>
            <button aria-label="Previous photo" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <div>
              <small>
                {index + 1} / {album.length} · {current.year}
              </small>
              <p>{current.alt}</p>
            </div>
            <button aria-label="Next photo" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </footer>
        </div>
      </dialog>
    </div>
  );
}
function Overview({
  mode,
  year,
  setYear,
  select,
  focus,
}: {
  mode: number;
  year: number;
  setYear: (i: number) => void;
  select: (i: number) => void;
  focus: number | null;
}) {
  const y = timeline[year];
  const trackButtons = trackNames.map((name, i) => (
    <a
      href={"#path-" + i}
      key={name}
      className={"glassNode color" + i}
      onClick={() => {
        if (focus !== i) select(i);
      }}
    >
      <img src={`/art/symbol${i}.webp`} alt="" />
      {name}
      <small>
        {chapters[y.year].lanes[i].length
          ? ["Data → Intelligence", "Hardware → Systems", "Ideas → Products"][i]
          : "No activity recorded"}
      </small>
    </a>
  ));
  return (
    <div key={mode} className={"overview mode" + mode}>
      {mode === 0 && (
        <>
          <div className="globe">
            <strong>{y.year}</strong>
            <small>{y.year === 2020 ? "Starting Point" : y.stage}</small>
          </div>
          {[0, 1, 2].map((i) => (
            <i key={i} className={"ellipse color" + i} />
          ))}
          {trackButtons}
        </>
      )}
      {mode === 1 && (
        <div className="parallel">
          {trackNames.map((name, i) => {
            const Icon = icons[i];
            return (
              <div key={name} className={"lineTrack color" + i}>
                <a
                  href={"#path-" + i}
                  onClick={() => {
                    if (focus !== i) select(i);
                  }}
                >
                  <Icon />
                  {name}
                </a>
                {timeline.map(({ year: date }, k) => (
                  <button
                    key={date}
                    aria-label={`${name} ${date}`}
                    className={chapters[date].lanes[i].length ? "lit" : ""}
                    aria-pressed={year === k}
                    onClick={() => setYear(k)}
                  >
                    <span>{date}</span>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
      {mode === 2 && (
        <>
          <svg
            className="road"
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M80 232 Q150 80 220 152 T360 232 T500 152 T640 232 T780 152 T920 232"
              stroke="#75ceff"
              strokeWidth="3"
            />
          </svg>
          {timeline.map(({ year: date, stage }, i) => {
            const Icon = yearIcons[i];
            return (
              <button
                key={date}
                className="station"
                style={{ left: `${8 + 14 * i}%`, top: i % 2 ? "38%" : "58%" }}
                aria-pressed={i === year}
                title={stage}
                onClick={() => setYear(i)}
              >
                <Icon />
                {date}
              </button>
            );
          })}
        </>
      )}
      {mode === 3 && trackButtons}
      {mode === 4 && <Gallery key={year} year={year} full />}
    </div>
  );
}
