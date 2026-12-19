import { ArrowRight, ArrowUpRight, Mouse, Orbit } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { roles, roleDetails, bio, approach } from "./content";
import { icons } from "./Journey";
import type { ReactNode } from "react";
function Orbits({ front = false }: { front?: boolean }) {
  const id = front ? "arc" : "rings";
  return (
    <svg className={"rings " + id} viewBox="0 0 700 700" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#3be5ff" />
          <stop offset=".5" stopColor="#5286ff" />
          <stop offset="1" stopColor="#bf6bff" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        {front ? (
          <>
            <path d="M45 367 C -10 617 548 550 676 304" />
            <path opacity=".55" d="M43 395 C 28 646 593 513 663 338" />
            <path opacity=".5" d="M108 485 C 227 576 541 473 619 380" />
          </>
        ) : (
          <>
            {[280, 300, 325].map((r, i) => (
              <circle
                key={r}
                cx="355"
                cy="344"
                r={r}
                strokeDasharray={i === 1 ? "2 7" : undefined}
                opacity={i === 2 ? 0.25 : 0.62}
              />
            ))}
            <ellipse
              cx="354"
              cy="336"
              rx="340"
              ry="160"
              transform="rotate(-19 354 336)"
              opacity=".7"
            />
            <ellipse
              cx="354"
              cy="336"
              rx="322"
              ry="197"
              transform="rotate(24 354 336)"
              opacity=".6"
            />
          </>
        )}
      </g>
    </svg>
  );
}
export default function Hero({
  select,
  children,
}: {
  select: (n: number) => void;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <section
      id="Home"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && !reduced)
          e.currentTarget.style.setProperty("--move", `${(e.clientX / innerWidth - 0.5) * 14}px`);
      }}
    >
      <div className="stage wrap">
        <div className="intro">
          <div className="label">
            <Orbit size={21} /> The Builder’s Universe
          </div>
          <h1>
            I BUILD
            <br />
            <em>INTELLIGENT</em>
            <br />
            THINGS<span>.</span>
          </h1>
          <p>
            AI Engineering. Embedded Systems.
            <br /> Entrepreneurship.
          </p>
          <div className="actions">
            <a href="#Journey" className="primary">
              Explore My Journey <ArrowRight size={18} />
            </a>
            <a href="#Projects" className="secondary">
              Explore My Projects <ArrowUpRight size={18} />
            </a>
          </div>
          {children}
        </div>
        <div className="scene">
          <Orbits />
          <div className="particles">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <i key={i} style={{ transform: `rotate(${i * 60}deg)` }} />
            ))}
          </div>
          <div className="face">
            <motion.img
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85 }}
              src="/art/malak.webp"
              alt="Malak El-Atfy"
              fetchPriority="high"
            />
          </div>
          <Orbits front />
          {roles.map((r, i) => {
            const Icon = icons[i];
            return (
              <motion.a
                key={r}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 * i + 0.2, duration: 0.65 }}
                className={"persona color" + i}
                href={"#path-" + i}
                onClick={() => select(i)}
                aria-label={r}
                aria-describedby={"description-" + i}
              >
                <img src={`/art/persona${i}.webp`} alt="" />
                <span>
                  <Icon />
                  {r}
                </span>
                <small id={"description-" + i}>{roleDetails[i]}</small>
              </motion.a>
            );
          })}
        </div>
      </div>
      <a className="scrollcue" href="#About">
        <Mouse size={18} />
        Scroll to explore
      </a>
    </section>
  );
}
export function About({ select }: { select: (i: number) => void }) {
  return (
    <section id="About" className="wrap block">
      <div className="story">
        <figure>
          <img src="/art/malak.webp" alt="Malak El-Atfy" loading="lazy" />
          <figcaption>
            Malak El-Atfy<small>AI & Data Science · Horus University Egypt</small>
          </figcaption>
        </figure>
        <div>
          <div className="label">02 / About</div>
          <h2>
            BEHIND THE <em>BUILDER.</em>
          </h2>
          {bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="dimensions">
            {roles.map((r, i) => {
              const Icon = icons[i];
              return (
                <a onClick={() => select(i)} key={r} className={"color" + i} href={"#path-" + i}>
                  <Icon size={18} />
                  {r}
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="approach">
        <b>My approach</b>
        {approach.map((a) => (
          <span key={a}>{a}</span>
        ))}
      </div>
    </section>
  );
}
