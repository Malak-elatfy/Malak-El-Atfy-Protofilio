import {
  Activity,
  HeartPulse,
  Ambulance,
  House,
  Sprout,
  Cloud,
  Hand,
  Accessibility,
  BookOpen,
  Gamepad2,
  ChartSpline,
  Cpu,
  GraduationCap,
  AudioLines,
  Binary,
  Bot,
  Cross,
  Globe2,
  Navigation,
  Shield,
  Sigma,
  Fingerprint,
  Wind,
  Waves,
  Gem,
  Triangle,
  FunctionSquare,
} from "lucide-react";
import type { Project } from "./content";
const marks: Record<string, typeof Shield> = {
  heart: HeartPulse,
  nurse: Ambulance,
  home: House,
  plant: Sprout,
  urban: Cloud,
  motion: Hand,
  chair: Accessibility,
  learn: BookOpen,
  maker: Gamepad2,
  stats: ChartSpline,
  process: Cpu,
  enrollment: GraduationCap,
  shield: Shield,
  crystal: Gem,
  prism: Triangle,
  math: FunctionSquare,
  wind: Wind,
  earth: Globe2,
  pulse: Cross,
  agent: Bot,
  logic: Binary,
  beacon: Navigation,
  sigma: Sigma,
  ripple: Waves,
  scan: Fingerprint,
};
export default function ProjectSignature({ project }: { project: Project }) {
  const type = project.signature,
    Icon = marks[type] ?? AudioLines;
  return (
    <span className={"sig sig-" + type} aria-hidden="true">
      {type === "radar" ? (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M24 6 5 39H43L24 6 24 28 5 39M24 28 43 39M14 23H34L24 39Z" />
          {[
            [24, 6],
            [5, 39],
            [43, 39],
            [24, 28],
            [14, 23],
            [34, 23],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="currentColor" />
          ))}
        </svg>
      ) : (
        <Icon strokeWidth={1.65} />
      )}
      {["shield", "pulse", "sigma"].includes(type) && <Activity className="trace" />}
      <i />
    </span>
  );
}
