import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  BrainCircuit,
  Cpu,
  Rocket,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Trophy,
  ChevronDown,
  MapPin,
  ArrowUp,
  Activity,
} from "lucide-react";
import { projects, tracks, links, skills, years, experience } from "./content";
const nav = [
  "Home",
  "Journey",
  "Projects",
  "Startups",
  "Skills",
  "Achievements",
  "Experience",
  "Contact",
];
const roles = ["AI Engineer", "Embedded Systems Builder", "Startup Founder"];
const icons = [BrainCircuit, Cpu, Rocket];
const socials = [
  "https://github.com/Malak-elatfy",
  "https://www.linkedin.com/in/malak-elatfy-168915328",
  "mailto:malakelatfy75@gmail.com",
];
function Socials() {
  return (
    <div className="socials">
      {[Github, Linkedin, Mail].map((Icon, i) => (
        <a
          key={i}
          href={socials[i]}
          aria-label={["GitHub", "LinkedIn", "Email"][i]}
          target={i < 2 ? "_blank" : undefined}
          rel="noreferrer"
        >
          <Icon size={21} />
        </a>
      ))}
      <span />
      <small>
        <MapPin size={15} />
        New Damietta, Egypt
      </small>
    </div>
  );
}
function Art({ id }: { id: number }) {
  return id === 9 ? (
    <div className="medical">
      <Activity size={80} />
    </div>
  ) : (
    <img loading="lazy" className="projectart" src={`/art/grid${id}.webp`} alt="" />
  );
}
function Heading({ id, title }: { id: number; title: string }) {
  return (
    <>
      <div className="label">
        0{id + 1} / {nav[id]}
      </div>
      <h2>{title}</h2>
    </>
  );
}
export default function App() {
  const [menu, setMenu] = useState(false),
    [active, setActive] = useState(0),
    [year, setYear] = useState(6),
    [node, setNode] = useState([0, 6]),
    [project, setProject] = useState(0),
    [venture, setVenture] = useState(1),
    [skill, setSkill] = useState(0),
    [tab, setTab] = useState(0),
    [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  function open(i: number) {
    setProject(i);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section"));
    function update() {
      let current = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top < innerHeight * 0.38) current = i;
      });
      setActive(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4 ? 7 : current,
      );
    }
    update();
    window.addEventListener("scroll", update);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  const [track, step] = node,
    related = links[track][step],
    p = projects[project],
    v = projects[venture],
    s = skills[skill];
  const item = (title: string, i: number) => (
    <a
      key={title}
      className={active === i ? "current" : ""}
      onClick={() => setMenu(false)}
      href={"#" + title}
    >
      {title}
    </a>
  );
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="logo" href="#Home" onClick={() => setMenu(false)}>
            <svg width="49" height="46" viewBox="0 0 55 50" fill="none">
              <defs>
                <linearGradient id="m">
                  <stop stopColor="#4cecff" />
                  <stop offset=".5" stopColor="#477aff" />
                  <stop offset="1" stopColor="#c27aff" />
                </linearGradient>
              </defs>
              <path
                d="M7 39 18 10 27 29 39 10 46 39"
                stroke="url(#m)"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path d="M13 25C-14 48 28 37 47 17Q54 9 43 13" stroke="#78ceff" strokeWidth="2" />
              <circle cx="48" cy="13" r="3" fill="white" />
            </svg>
            Malak El-Atfy
          </a>
          <nav className={menu ? "shown" : ""}>
            {nav.slice(0, 5).map(item)}
            <button
              className={active === 5 || active === 6 ? "current" : ""}
              onClick={() => setMenu(!menu)}
              aria-expanded={menu}
            >
              More <ChevronDown size={15} />
            </button>
            <div className="extra">
              {item(nav[5], 5)}
              {item(nav[6], 6)}
            </div>
          </nav>
          <a href="#Contact" onClick={() => setMenu(false)} className="talk">
            Let’s Talk <ArrowUpRight size={17} />
          </a>
          <button className="hamb" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main onClick={() => setMenu(false)}>
        <section
          id="Home"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse")
              e.currentTarget.style.setProperty(
                "--move",
                `${(e.clientX / innerWidth - 0.5) * 12}px`,
              );
          }}
        >
          <div className="stage">
            <div className="cosmos">
              <img className="bg" src="/art/space.webp" alt="" />
              <img
                className="portrait"
                src="/art/malak.webp"
                alt="Malak El-Atfy"
                fetchPriority="high"
              />
              <img src="/art/orbit.webp" alt="" className="orbit" />
            </div>
            <div className="wrap intro">
              <div className="label">The Builder’s Universe</div>
              <h1>
                I BUILD
                <br />
                <em>INTELLIGENT</em>
                <br />
                THINGS<span>.</span>
              </h1>
              <p>
                Engineering AI systems, building connected hardware, and turning ideas into
                real-world products.
              </p>
              <div className="actions">
                <a href="#Journey" className="primary">
                  Explore My Journey <ArrowRight size={18} />
                </a>
                <a href="#Projects" className="secondary">
                  View My Projects <ArrowUpRight size={18} />
                </a>
              </div>
              <Socials />
            </div>
          </div>
          <div className="wrap rolegrid">
            {icons.map((Icon, i) => (
              <a
                className={"role color" + i}
                href={"#path-" + i}
                key={i}
                onClick={() => setNode([i, tracks[i].length - 1])}
              >
                <img src={`/art/roles${i}.webp`} alt="" />
                <div>
                  <Icon size={30} />
                  <h3>{roles[i]}</h3>
                  <small>
                    {
                      ["Data into intelligence", "Hardware into connectivity", "Ideas into impact"][
                        i
                      ]
                    }
                  </small>
                </div>
                <ArrowUpRight className="corner" size={19} />
              </a>
            ))}
          </div>
        </section>
        <section id="Journey" className="wrap block">
          <Heading id={1} title="Career Pipeline" />
          <p>
            I’m Malak, an AI & Data Science student at Horus University Egypt. My journey connects
            three paths, from building robots to designing intelligent products.
          </p>
          <div className="years">
            {years.map((_, i) => (
              <button key={i} aria-pressed={year === i} onClick={() => setYear(i)}>
                {2020 + i}
              </button>
            ))}
          </div>
          <div className="events" key={year}>
            <strong>{2020 + year}</strong>
            <div>
              {years[year].map((e, i) => (
                <button
                  key={e}
                  onClick={() => {
                    if (year === 3 || (year === 4 && i === 1)) open(4);
                    else if (year === 5 && !i) open(3);
                    else if (year === 6 && !i) open(1);
                    else
                      document.getElementById(year ? "award-" + year : "Journey")?.scrollIntoView();
                  }}
                >
                  {e} <ArrowUpRight size={14} />
                </button>
              ))}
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
                      onClick={() => {
                        setNode([i, k]);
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
          <div className={"connection color" + track}>
            <div>
              <b>{tracks[track][step]}</b>
              <p>
                {
                  [
                    "Applied intelligence meets product design",
                    "Hardware meets real-world needs",
                    "Product strategy meets engineering",
                  ][track]
                }{" "}
                · {projects[related][4]}
              </p>
            </div>
            <button onClick={() => open(related)}>
              {projects[related][0]} <ArrowUpRight />
            </button>
          </div>
        </section>
        <section id="Projects" className="wrap block">
          <Heading id={2} title="Project Vault" />
          <div className="vault">
            {projects.slice(0, expanded ? 10 : 5).map(([name, desc, role, status], i) => (
              <button key={name} className="project" onClick={() => open(i)}>
                <Art id={i} />
                <div className="info">
                  <small>{status}</small>
                  <h3>
                    {name}
                    <ArrowUpRight />
                  </h3>
                  <p>{desc}</p>
                  <small>{role}</small>
                </div>
              </button>
            ))}
          </div>
          <button className="secondary center" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show fewer" : "View all 10 projects"}
            <ChevronDown style={{ transform: expanded ? "rotate(180deg)" : "" }} size={18} />
          </button>
        </section>
        <section id="Startups" className="wrap block color2">
          <Heading id={3} title="Startup Lab" />
          <div className="tabs">
            {[1, 0].map((i) => (
              <button key={i} aria-pressed={venture === i} onClick={() => setVenture(i)}>
                {projects[i][0]}
              </button>
            ))}
          </div>
          <article key={venture}>
            <Art id={venture} />
            <div>
              <small>
                {v[2]} · {v[3]}
              </small>
              <h3>{v[1]}</h3>
              <p>{v[5]}</p>
              <h4>Business model</h4>
              <p>
                {venture
                  ? "B2B2C through universities and incubators. Top 10 student teams at DevOpsDays Cairo 2026."
                  : "Hardware sales, school packages and SaaS behavioral reports. Estimated bill of materials: 990–1,297 EGP. Target retail: 2,999 EGP, with modeled break-even around 112 units. Refined during Rally acceleration."}
              </p>
              <small>{v[4]}</small>
            </div>
          </article>
        </section>
        <section id="Skills" className="wrap block color1">
          <Heading id={4} title="Skills Evolution" />
          <div className="skillgrid">
            <div className="tabs">
              {skills.map(([name], i) => (
                <button key={name} aria-pressed={skill === i} onClick={() => setSkill(i)}>
                  {name}
                </button>
              ))}
            </div>
            <div className="detail" key={skill}>
              <small>Applied through projects & training</small>
              <h3>{s[0]}</h3>
              <p>{s[1]}</p>
              <p>{s[2]}</p>
              <button onClick={() => open(s[3])}>
                {projects[s[3]][0]} <ArrowUpRight />
              </button>
            </div>
          </div>
        </section>
        <section className="wrap block gold" id="Achievements">
          <Heading id={5} title="Achievements & Global Exposure" />
          <div className="awards">
            {[5, 4, 2].map((i) => (
              <div key={i}>
                <Trophy size={36} />
                <small>{2020 + i}</small>
                <h3>{years[i][0]}</h3>
              </div>
            ))}
          </div>
          {[6, 5, 4, 3, 2, 1].map((i) => (
            <div id={"award-" + i} key={i} className="row">
              <strong>{2020 + i}</strong>
              <div>
                {years[i]
                  .filter((_, j) => i !== 3 || !j)
                  .map((e) => (
                    <p key={e}>{e}</p>
                  ))}
              </div>
            </div>
          ))}
          <div className="row">
            <strong>Hackathon</strong>
            <p>ICEAlex · Top 75 of 300 teams</p>
          </div>
        </section>
        <section className="wrap block" id="Experience">
          <Heading id={6} title="Experience & Leadership" />
          <div className="tabs">
            {["Internships & Education", "Leadership", "Training & Events"].map((t, i) => (
              <button key={t} aria-pressed={tab === i} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
          </div>
          {experience[tab].map(([date, org, role, desc]) => (
            <div className="row" key={org}>
              <strong>{date}</strong>
              <div>
                <small>{org}</small>
                <h3>{role}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </section>
        <section id="Contact">
          <div className="wrap block">
            <div className="label">I don’t just learn technology. I build with it.</div>
            <h2>
              LET’S BUILD SOMETHING
              <br />
              <em>AMAZING TOGETHER.</em>
            </h2>
            <p>
              Open to meaningful collaborations, innovative projects, research opportunities, and
              conversations that turn ideas into impact.
            </p>
            <a className="primary" href={socials[2]}>
              malakelatfy75@gmail.com <ArrowUpRight />
            </a>
            <Socials />
            <a href="#Home" className="top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </section>
      </main>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          <Art id={project} />
          <div className="info">
            <small>{[p[6], p[3]].filter(Boolean).join(" · ")}</small>
            <h3>{p[0]}</h3>
            <h4>{p[1]}</h4>
            <p>{p[5]}</p>
            <b>{p[2]}</b>
            <small>{p[4]}</small>
          </div>
        </div>
      </dialog>
    </>
  );
}
