import { useState } from "react";
import { ImageOff, ZoomIn } from "lucide-react";

export type Evidence = { src: string; caption: string; kind: "Certificate" | "Photo" | "Project artwork" };

const proof = (src: string, caption: string, kind: Evidence["kind"] = "Certificate"): Evidence => ({
  src, caption, kind,
});

const pioneers = proof("/projects/pioneers.webp", "Start Your Future · Pioneers 2030");
const missouri = proof("/journey/missouri.webp", "University of Missouri · Sustainable Development & SDGs Leadership");
const ebhar = proof("/journey/ebhar-certificate.webp", "Ebhar Misr 2024 · Certificate of attendance");
const ebharPitch = proof("/journey/pitch-2024.webp", "Ebhar Misr · Project pitch", "Photo");
const innovEgypt = proof("/projects/innov.webp", "InnovEgypt · TIEC / ITIDA");
const nasa = proof("/projects/lumina.webp", "NASA Space Apps Damietta · Lumina-X, second-place certificate");
const rallyAcceleration = proof("/journey/image.webp", "Rally Acceleration Program · Certificate of completion");
const rallyIdeation = proof("/journey/rally-ideation-certificate.webp", "Rally Egypt · Ideation Camp certificate");
const discovery = proof("/projects/discovery.webp", "Discovery Ambassadors Team · Certificate of appreciation");
const greenAura = proof("/projects/green.webp", "Green Aura Sustainability Initiative · Certificate of appreciation");
const medicalAi = proof("/projects/medical-ai.webp", "AI for Medical Applications · Certificate of completion");
const nvidia = proof("/projects/nvidia.webp", "NVIDIA · Fundamentals of Deep Learning");

// Milestone indices are local to each year in the career timeline.
export const awardEvidence: Record<string, readonly Evidence[]> = {
  "2021:1": [proof("/journey/rc-egypt-2021.webp", "Robot Challenge Egypt · National championship")],
  "2022:0": [pioneers],
  "2024:0": [
    proof("/journey/rcj-second.webp", "RoboCupJunior Egypt · Second-place certificate"),
    proof("/journey/rcj-trophies-2024.webp", "RoboCupJunior Egypt · Rescue Maze and First Superteam trophies", "Photo"),
  ],
  "2024:1": [ebhar, ebharPitch],
  "2024:2": [proof("/journey/basef-2024.webp", "BASEF 2024 · Finals", "Photo")],
  "2025:0": [nasa, proof("/journey/nasa-2025-photo.webp", "NASA Space Apps Challenge · Event photo", "Photo")],
  "2025:1": [innovEgypt],
  "2025:2": [proof("/journey/ugrf.webp", "UGRF · Nile University finalist certificate")],
  "2026:0": [proof("/projects/devops.webp", "DevOpsDays Cairo · Event photo", "Photo")],
  "2026:1": [proof("/journey/rally-egypt-2026.webp", "Rally Egypt · Entrepreneurship Competition", "Photo")],
  "2026:4": [proof("/projects/fikr.webp", "FIKR · FinTech Got Talent project artwork", "Project artwork")],
};

export const experienceEvidence: Record<string, readonly Evidence[]> = {
  "Head of Business Development": [proof("/projects/rally-head.webp", "Rally-HUE · Head of Business Development", "Photo")],
  "Green Aura Sustainability Initiative": [greenAura],
  "Discovery Ambassadors Team": [discovery],
  "AI for Medical Applications": [medicalAi],
  "Rally Acceleration Program": [rallyAcceleration, rallyIdeation],
  InnovEgypt: [innovEgypt],
  "NVIDIA Deep Learning Institute": [nvidia],
  "Ebhar Misr": [ebhar, ebharPitch],
  "Sustainable Development & SDGs Leadership": [missouri],
};

export const trainingCertificates = [medicalAi, rallyAcceleration, rallyIdeation, nvidia, missouri];

export function EvidenceImage({ item, full = false }: { item: Evidence; full?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="grid min-h-24 place-content-center gap-2 bg-[#101832] p-4 text-center text-sm text-[#d0ddf5]">
        <ImageOff className="mx-auto" size={20} /> Image unavailable
      </span>
    );
  }
  return (
    <img
      src={item.src}
      alt={full ? item.caption : ""}
      loading={full ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={full ? "mx-auto max-h-[72dvh] w-full object-contain" : "aspect-[8/5] w-full object-cover"}
    />
  );
}

export function EvidenceGallery({
  items,
  onView,
  feature = false,
}: {
  items?: readonly Evidence[];
  onView: (item: Evidence) => void;
  feature?: boolean;
}) {
  if (!items?.length) return null;
  return (
    <ul className={feature ? "m-0 grid w-full list-none gap-3 p-0" : "my-3 grid w-full list-none grid-cols-2 gap-3 p-0 md:grid-cols-[repeat(auto-fit,minmax(9rem,13rem))]"}>
      {(feature ? items.slice(0, 1) : items).map((item) => (
        <li key={item.src} className="min-w-0">
          <button
            type="button"
            className="group block w-full overflow-hidden rounded-xl border border-white/20 bg-[#0b132a] text-left hover:border-[#93bdff]"
            onClick={() => onView(item)}
            aria-label={`Open ${item.kind.toLowerCase()}: ${item.caption}`}
            aria-haspopup="dialog"
          >
            <span className="relative block overflow-hidden">
              <EvidenceImage item={item} />
              <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-[#071124] text-white group-hover:bg-[#1c3d77]">
                <ZoomIn size={17} aria-hidden="true" />
              </span>
            </span>
            <span className="block px-3 py-2 text-sm leading-snug text-[#dce7ff]">{item.caption}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
