import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  LayoutGrid,
  Home,
  UserRound,
  Route,
  Boxes,
  Rocket,
  BrainCircuit,
  Briefcase,
  X,
  Trophy,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { MotionConfig, motion, useScroll } from "motion/react";
import { projects, nav, socials, skills, experience, timeline, undatedAward } from "./content";
import Vault, { Lab, CaseStudy } from "./Projects";
import Journey, { Milestone } from "./Journey";
import Hero, { About } from "./Hero";
import { awardEvidence, experienceEvidence, trainingCertificates, EvidenceGallery, EvidenceImage, type Evidence } from "./Evidence";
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
    [track, setTrack] = useState<number | null>(null),
    [project, setProject] = useState<number | null>(null),
    [visited, setVisited] = useState(new Set<number>()),
    [skill, setSkill] = useState(0),
    [tab, setTab] = useState(0),
    [milestone, setMilestone] = useState<number[] | null>(null),
    [evidence, setEvidence] = useState<{ items: readonly Evidence[]; title: string } | null>(null);
  const { scrollYProgress } = useScroll();
  function show(y: number, i: number) {
    setMilestone([y, i]);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }
  const dialog = useRef<HTMLDialogElement>(null);
  const evidenceDialog = useRef<HTMLDialogElement>(null);
  function viewEvidence(items: readonly Evidence[], title: string) {
    setEvidence({ items, title });
    evidenceDialog.current?.showModal();
    if (evidenceDialog.current) evidenceDialog.current.scrollTop = 0;
  }
  function open(i: number) {
    setVisited((old) => new Set(old).add(i));
    setMilestone(null);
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
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4 ? 8 : current,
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
  const s = skills[skill];
  const pageIcons = [Home, UserRound, Route, Boxes, Rocket, BrainCircuit, Trophy, Briefcase, Mail];
  const item = (title: string, i: number) => (
    <a
      key={title}
      aria-current={active === i ? "location" : undefined}
      className={active === i ? "current" : ""}
      onClick={() => setMenu(false)}
      href={"#" + title}
    >
      {title}
    </a>
  );
  return (
    <MotionConfig reducedMotion="user">
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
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
          <nav aria-label="Quick links">{nav.slice(0, 5).map(item)}</nav>
          <div className="indexLinks">
            <button
              className="contents"
              aria-label="Table of contents"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <LayoutGrid />}
              <span>Index</span>
            </button>
            <a
              className="networkLink"
              href={socials[1]}
              aria-label="LinkedIn"
              title="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={19} />
            </a>
          </div>
          {menu && (
            <nav className="indexPanel" aria-label="Table of contents">
              {nav.map((name, i) => {
                const Icon = pageIcons[i];
                return (
                  <a
                    key={name}
                    href={"#" + name}
                    aria-current={active === i ? "location" : undefined}
                    onClick={() => setMenu(false)}
                  >
                    <Icon />
                    <span>{name}</span>
                    <small>0{i + 1}</small>
                  </a>
                );
              })}
            </nav>
          )}
          <a
            className="talk"
            href="#Contact"
            aria-current={active === 8 ? "location" : undefined}
            onClick={() => setMenu(false)}
          >
            Connect With Me <ArrowUpRight size={17} />
          </a>
        </div>
      </header>
      <main onClick={() => setMenu(false)}>
        <Hero select={setTrack}>
          <Socials />
        </Hero>
        <About select={setTrack} />
        <section id="Journey" className="wrap block">
          <div className="journeyHeading">
            <h2>Career Pipeline</h2>
            <p>Three Paths. One Journey.</p>
          </div>
          <Journey
            open={open}
            focus={track}
            select={(i) => setTrack(track === i ? null : i)}
            show={show}
          />
        </section>
        <section id="Projects" className="wrap block">
          <Vault open={open} visited={visited} />
        </section>
        <section id="Startups" className="wrap block color2">
          <Heading id={4} title="Startup Lab" />
          <Lab />
        </section>
        <section id="Skills" className="wrap block color1">
          <Heading id={5} title="Skills Evolution" />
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
              <div className="tech">
                {s[1].split(" · ").map((name, i) => (
                  <motion.span
                    key={name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    {name}
                  </motion.span>
                ))}
              </div>
              <p>{s[2]}</p>
              <button onClick={() => open(s[3])}>
                {projects[s[3]].name} <ArrowUpRight />
              </button>
            </div>
          </div>
        </section>
        <section className="wrap block gold" id="Achievements">
          <Heading id={6} title="Achievements & Global Exposure" />
          <div className="awards">
            {[5, 4, 2].map((i) => (
              <div key={i}>
                <Trophy size={36} />
                <small>{timeline[i].year}</small>
                <h3>
                  <button type="button" className="min-h-11 text-left" aria-haspopup="dialog" onClick={() => show(i, 0)}>
                    {timeline[i].milestones[0].title} <ArrowUpRight className="inline" size={16} aria-hidden="true" />
                  </button>
                </h3>
              </div>
            ))}
          </div>
          {timeline
            .map(
              ({ milestones, year }, i) =>
                i > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="row"
                    key={year}
                  >
                    <strong>{year}</strong>
                    <div className="min-w-0 flex-1">
                      {milestones.map(
                        ({ title, category }, k) =>
                          category !== "Project" && (
                            <div key={title}>
                              <button className="award min-h-11" aria-haspopup="dialog" onClick={() => show(i, k)}>
                                <small>{category}</small>
                                {title}
                                <ArrowUpRight size={16} />
                              </button>
                            </div>
                          ),
                      )}
                    </div>
                  </motion.div>
                ),
            )
            .reverse()}
          <div className="row">
            <strong>Hackathon</strong>
            <p>{undatedAward}</p>
          </div>
          <div className="border-t border-white/15 pt-6">
            <h3>
              <button type="button" className="inline-flex min-h-11 items-center gap-2 text-left" aria-haspopup="dialog" onClick={() => viewEvidence(trainingCertificates, "Training Certificates")}>
                Training Certificates <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </h3>
          </div>
        </section>
        <section className="wrap block" id="Experience">
          <Heading id={7} title="Experience & Leadership" />
          <div className="tabs">
            {["Internships & Education", "Leadership", "Training & Events"].map((t, i) => (
              <button key={t} aria-pressed={tab === i} onClick={() => setTab(i)}>
                {t}
              </button>
            ))}
          </div>
          {experience[tab].map(([date, org, role, desc]) => {
            const items = experienceEvidence[role] ?? experienceEvidence[org];
            return (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="row"
                key={`${org}:${role}`}
              >
                <strong>{date}</strong>
                <div className="min-w-0 flex-1">
                  <small>{org}</small>
                  <h3>
                    {items?.length ? (
                      <button
                        type="button"
                        className="inline-flex min-h-11 items-center gap-2 text-left"
                        aria-haspopup="dialog"
                        onClick={() => viewEvidence(items, `${org} · ${role}`)}
                      >
                        {role} <ArrowUpRight size={16} className="shrink-0 text-[#92caff]" aria-hidden="true" />
                      </button>
                    ) : role}
                  </h3>
                  <p>{desc}</p>
                </div>
              </motion.div>
            );
          })}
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
              {socials[2].slice(7)} <ArrowUpRight />
            </a>
            <Socials />
            <a href="#Home" className="top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </section>
      </main>
      <dialog
        className={milestone ? undefined : "projectDialog"}
        style={milestone ? { overflowY: "auto" } : undefined}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          setProject(null);
          setMilestone(null);
        }}
        aria-label={milestone ? "Milestone details" : "Project details"}
        ref={dialog}
        onClick={(e) => {
          if (e.currentTarget === e.target) e.currentTarget.close();
        }}
      >
        <div>
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          {milestone ? (
            <Milestone year={milestone[0]} index={milestone[1]} open={open}>
              <EvidenceGallery
                items={awardEvidence[`${timeline[milestone[0]].year}:${milestone[1]}`]}
                onView={(item) => viewEvidence([item], item.caption)}
              />
            </Milestone>
          ) : (
            project !== null && (
              <CaseStudy
                key={project}
                project={projects[project]}
                close={() => dialog.current?.close()}
              />
            )
          )}
        </div>
      </dialog>
      <dialog
        className="viewer"
        style={{ overflowY: "auto" }}
        aria-labelledby="evidence-title"
        ref={evidenceDialog}
        onClose={(event) => { if (!event.currentTarget.open) setEvidence(null); }}
        onClick={(e) => {
          if (e.currentTarget === e.target) e.currentTarget.close();
        }}
      >
        {evidence && (
          <div className="relative bg-[#080e23] px-4 pt-16 pb-5 sm:px-6">
            <button className="close grid size-11 place-items-center" autoFocus aria-label="Close photos and certificates" onClick={() => evidenceDialog.current?.close()}>
              <X size={22} />
            </button>
            <h3 id="evidence-title" className="mb-5 text-center">{evidence.title}</h3>
            {evidence.items.map((item) => (
              <figure key={item.src} className="mb-6">
                <EvidenceImage item={item} full />
                <figcaption className="mt-3 text-center text-sm leading-relaxed text-[#e3ebff]">
                  <span className="mr-2 font-semibold text-[#92caff]">{item.kind}</span>
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </dialog>
    </MotionConfig>
  );
}
