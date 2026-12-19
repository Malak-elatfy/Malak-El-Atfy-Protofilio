import { useState } from "react";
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
export default function Journey({
  open,
  node,
  select,
  show,
}: {
  open: (i: number) => void;
  node: number[];
  select: (n: number[]) => void;
  show: (y: number, i: number) => void;
}) {
  const [year, setYear] = useState(6);
  const y = timeline[year];
  const [track, step] = node,
    related = links[track][step],
    p = projects[related];
  return (
    <>
      <div className="years">
        {timeline.map(({ year: date }, i) => (
          <button key={i} aria-pressed={year === i} onClick={() => setYear(i)}>
            {date}
          </button>
        ))}
      </div>
      <div className="events" key={year}>
        <div>
          <strong>{y.year}</strong>
          <h4>{y.stage}</h4>
        </div>
        <div>
          {!y.milestones.length && <p>The first documented competition result is from 2021.</p>}
          {y.milestones.map(({ title }, i) => (
            <button key={title} onClick={() => show(year, i)}>
              {title} <ArrowUpRight size={16} />
            </button>
          ))}
          <div className="yearprojects">
            {y.projects.map((id) => (
              <button key={id} onClick={() => open(id)}>
                {projects[id].name} <ArrowUpRight size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="paths">
        {tracks.map((list, i) => {
          const Icon = icons[i];
          return (
            <div id={"path-" + i} className={"track color" + i} key={i}>
              <h3>
                <Icon />
                {["AI Engineering", "Embedded Systems", "Entrepreneurship"][i]}
              </h3>
              {list.map((name, k) => (
                <button
                  key={name}
                  className={links[i][k] === related ? "linked" : ""}
                  onClick={() => {
                    select([i, k]);
                    if (window.matchMedia("(max-width:740px)").matches) open(links[i][k]);
                  }}
                  aria-pressed={track === i && step === k}
                >
                  {name}
                </button>
              ))}
            </div>
          );
        })}
      </div>
      <div key={node.join()} className={"connection color" + track}>
        <div>
          <b>
            {tracks[track][step]} / {[p.category, ...p.tags].join(" + ")}
          </b>
          <p>{p.technologies.join(" · ")}</p>
        </div>
        <button onClick={() => open(related)}>
          {p.name} <ArrowUpRight />
        </button>
      </div>
    </>
  );
}
