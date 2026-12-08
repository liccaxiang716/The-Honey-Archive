import { BotanicalBloom, WaxCombMark } from "./NaturalHistoryMarks";
import React, { useId, useState } from "react";
import { Check, Flower2, Hexagon, Wind } from "lucide-react";
import type { FlightWaypoint, HoneySpecimen } from "../data/honeySpecimens";

interface SampleHiveVignetteProps {
  specimen: HoneySpecimen;
  waypoints: FlightWaypoint[];
  reduceMotion: boolean;
}

const HIVE_MOMENTS = [
  {
    id: "gather",
    title: "Gather",
    Icon: Flower2,
    caption:
      "Foragers collect nectar from flowering plants. A variety takes its name from a characteristic floral source.",
    prompt: "Tap each blossom to guide the forager and fill its nectar crop.",
  },
  {
    id: "carry",
    title: "Carry",
    Icon: Wind,
    caption:
      "Back at the hive threshold, returning bees share direction cues and pass nectar to house workers.",
    prompt: "Tap to pass the gathered nectar droplet into the colony.",
  },
  {
    id: "store",
    title: "Store",
    Icon: Hexagon,
    caption:
      "Workers process nectar with enzymes, reduce its water content and seal ripened honey in wax cells.",
    prompt: "Tap the three comb cells to fan moisture down and cap them in wax.",
  },
] as const;

const SAMPLE_BLOOMS = [
  { id: "sb-1", x: 110, y: 58, label: "Margin bloom", color: "#F1BF4B" },
  { id: "sb-2", x: 235, y: 46, label: "Scrub cluster", color: "#E598A8" },
  { id: "sb-3", x: 358, y: 60, label: "Border flora", color: "#A98FC7" },
];

function miniHexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

export const SampleHiveVignette: React.FC<SampleHiveVignetteProps> = ({
  specimen,
  waypoints,
  reduceMotion,
}) => {
  const uid = useId().replace(/:/g, "");
  const [hiveMoment, setHiveMoment] = useState<number>(0);
  const [visitedBlooms, setVisitedBlooms] = useState<string[]>(["sb-1"]);
  const [activeBloomIdx, setActiveBloomIdx] = useState<number>(0);
  const [nectarPassed, setNectarPassed] = useState<boolean>(false);
  const [cellStates, setCellStates] = useState<("nectar" | "ripe" | "capped")[]>([
    "nectar",
    "ripe",
    "nectar",
  ]);

  const processPhoto = waypoints[hiveMoment + 1] ?? waypoints[0];
  const currentMoment = HIVE_MOMENTS[hiveMoment];
  const cappedCount = cellStates.filter((s) => s === "capped").length;

  const handleTapBloom = (idx: number, id: string) => {
    setActiveBloomIdx(idx);
    setVisitedBlooms((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleTapCell = (idx: number) => {
    setCellStates((prev) =>
      prev.map((s, i) => {
        if (i !== idx) return s;
        if (s === "nectar") return "ripe";
        if (s === "ripe") return "capped";
        return "nectar";
      }),
    );
  };

  const targetBloom = SAMPLE_BLOOMS[activeBloomIdx] ?? SAMPLE_BLOOMS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Column: Macro Photo + Tactile Mini Bee/Comb Strip */}
      <div className="flex flex-col overflow-hidden rounded-3xl border border-ink-900/15 bg-cream-50 shadow-sm lg:col-span-7">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-sage-800">
          {processPhoto && (
            <img
              src={processPhoto.imageUrl}
              alt={processPhoto.imageAlt}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent px-5 pt-10 pb-3.5 text-cream-50">
            <span className="font-mono text-[10px] uppercase tracking-wider text-honey-200">
              0{hiveMoment + 1} · {currentMoment.title} · General hive process
            </span>
            <h2 className="mt-0.5 font-serif text-2xl sm:text-3xl">{currentMoment.title}</h2>
          </div>
        </div>

        {/* Interactive Hands-on Natural-History Strip */}
        <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-cream-50 to-cream-100 p-4">
          <div className="flex items-center justify-between gap-2 text-xs text-ink-700">
            <span className="font-medium text-ink-900">{currentMoment.prompt}</span>
            <span className="shrink-0 rounded-full bg-honey-200/60 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink-950">
              {hiveMoment === 0
                ? `${visitedBlooms.length}/3 blooms`
                : hiveMoment === 1
                  ? nectarPassed
                    ? "Shared in hive"
                    : "Ready to pass"
                  : `${cappedCount}/3 capped`}
            </span>
          </div>

          {/* Moment 0 SVG: Interactive Mini Flower Patch */}
          {hiveMoment === 0 && (
            <div className="mt-2.5 overflow-hidden rounded-2xl border border-ink-900/10 bg-cream-50">
              <svg
                viewBox="0 0 470 112"
                className="h-auto w-full select-none"
                role="group"
                aria-label="Visit three flower clusters to gather nectar"
              >
                <path
                  d="M 40,86 Q 165,42 245,64 T 432,58"
                  fill="none"
                  stroke="#C4711B"
                  strokeOpacity="0.32"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />

                {SAMPLE_BLOOMS.map((b, idx) => {
                  const sampled = visitedBlooms.includes(b.id);
                  return (
                    <g
                      key={b.id}
                      transform={`translate(${b.x}, ${b.y})`}
                      onClick={() => handleTapBloom(idx, b.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleTapBloom(idx, b.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Visit ${specimen.floralSource}, flower ${idx + 1}`}
                      className="cursor-pointer"
                    >
                      <circle r="26" fill="transparent" />
                      <line x1="0" y1="10" x2="0" y2="48" stroke="#556950" strokeWidth="2" />
                      {sampled && (
                        <circle
                          r="19"
                          fill="#F6DC93"
                          fillOpacity="0.52"
                          stroke="#C4711B"
                          strokeWidth="1.2"
                          strokeDasharray="2 2"
                        />
                      )}
                      <BotanicalBloom kind={specimen.flowerType} />
                    </g>
                  );
                })}

                {/* Gliding Honeybee */}
                <g
                  style={{
                    transform: `translate(${targetBloom.x}px, ${targetBloom.y - 24}px)`,
                    transition: reduceMotion
                      ? "none"
                      : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                  pointerEvents="none"
                >
                  <g transform="rotate(75)">
                    <ellipse
                      cx="-8"
                      cy="-1"
                      rx="7.5"
                      ry="3.6"
                      transform="rotate(-24 -8 -1)"
                      fill="#FFFDF8"
                      stroke="#463F35"
                      strokeWidth="0.8"
                    />
                    <ellipse
                      cx="8"
                      cy="-1"
                      rx="7.5"
                      ry="3.6"
                      transform="rotate(24 8 -1)"
                      fill="#FFFDF8"
                      stroke="#463F35"
                      strokeWidth="0.8"
                    />
                    <ellipse
                      cx="0"
                      cy="2"
                      rx="4.2"
                      ry="6.5"
                      fill="#DDA03A"
                      stroke="#2C1C0D"
                      strokeWidth="1"
                    />
                    <line x1="-3.5" y1="1.5" x2="3.5" y2="1.5" stroke="#2C1C0D" strokeWidth="1.3" />
                    <line x1="-3.2" y1="4.5" x2="3.2" y2="4.5" stroke="#2C1C0D" strokeWidth="1.3" />
                    <circle cx="0" cy="-5.5" r="2.6" fill="#2C1C0D" />
                  </g>
                </g>
              </svg>
            </div>
          )}

          {/* Moment 1 SVG: Worker-to-Worker Nectar Pass & Hive Entrance */}
          {hiveMoment === 1 && (
            <button
              type="button"
              onClick={() => setNectarPassed((prev) => !prev)}
              className="mt-2.5 w-full overflow-hidden rounded-2xl border border-ink-900/12 bg-cream-50 p-2 text-left transition-colors hover:border-honey-600/50"
            >
              <svg viewBox="0 0 470 104" className="h-auto w-full select-none" aria-hidden="true">
                <WaxCombMark x={392} y={56} scale={0.8} />

                {/* Waggle Figure-Eight Cue */}
                <path
                  d="M 78,54 C 78,38 102,38 108,54 C 114,70 138,70 138,54 C 138,38 114,38 108,54 C 102,70 78,70 78,54 Z"
                  fill="none"
                  stroke="#C4711B"
                  strokeOpacity="0.5"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />

                {/* Returning Forager Bee */}
                <g
                  style={{
                    transform: `translate(${nectarPassed ? 208 : 168}px, 54px) rotate(90deg)`,
                    transition: reduceMotion ? "none" : "transform 450ms ease-out",
                  }}
                >
                  <ellipse
                    cx="-8"
                    cy="0"
                    rx="7.5"
                    ry="3.5"
                    transform="rotate(-24 -8 0)"
                    fill="#FFFDF8"
                    stroke="#463F35"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="8"
                    cy="0"
                    rx="7.5"
                    ry="3.5"
                    transform="rotate(24 8 0)"
                    fill="#FFFDF8"
                    stroke="#463F35"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="0"
                    cy="2"
                    rx="4.4"
                    ry="6.6"
                    fill="#DDA03A"
                    stroke="#2C1C0D"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy="-5.8" r="2.6" fill="#2C1C0D" />
                </g>

                {/* Shared Nectar Droplet */}
                <circle
                  cx={nectarPassed ? 252 : 196}
                  cy="54"
                  r="6.5"
                  fill={specimen.colorHex}
                  stroke="#FFFDF8"
                  strokeWidth="1.5"
                  style={{
                    transition: reduceMotion ? "none" : "cx 450ms ease-out",
                  }}
                />

                {/* House Worker Bee Receiving Nectar */}
                <g transform="translate(274, 54) rotate(-90)">
                  <ellipse
                    cx="-8"
                    cy="0"
                    rx="7.5"
                    ry="3.5"
                    transform="rotate(-24 -8 0)"
                    fill="#FFFDF8"
                    stroke="#463F35"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="8"
                    cy="0"
                    rx="7.5"
                    ry="3.5"
                    transform="rotate(24 8 0)"
                    fill="#FFFDF8"
                    stroke="#463F35"
                    strokeWidth="0.8"
                  />
                  <ellipse
                    cx="0"
                    cy="2"
                    rx="4.4"
                    ry="6.6"
                    fill="#C98423"
                    stroke="#2C1C0D"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy="-5.8" r="2.6" fill="#2C1C0D" />
                </g>
              </svg>
            </button>
          )}

          {/* Moment 2 SVG: 3 Interactive Specimen-Tinted Comb Hexagons */}
          {hiveMoment === 2 && (
            <div className="mt-2.5 overflow-hidden rounded-2xl border border-ink-900/15 bg-[#382210]">
              <svg
                viewBox="0 0 470 112"
                className="h-auto w-full select-none"
                role="group"
                aria-label="Tap three honeycomb cells to ripen and wax-cap"
              >
                <defs>
                  <linearGradient id={`sample-ripe-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={specimen.colorSecondaryHex} />
                    <stop offset="60%" stopColor={specimen.colorHex} />
                    <stop offset="100%" stopColor={specimen.colorShadowHex} />
                  </linearGradient>
                </defs>

                {[135, 235, 335].map((cx, idx) => {
                  const st = cellStates[idx];
                  return (
                    <g
                      key={cx}
                      onClick={() => handleTapCell(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleTapCell(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Comb cell ${idx + 1}: ${st}. Tap to advance ripening or wax cap`}
                      className="cursor-pointer"
                    >
                      <polygon
                        points={miniHexPoints(cx, 56, 38)}
                        fill="#5A3413"
                        stroke="#F2C66D"
                        strokeWidth="2.8"
                      />
                      <polygon
                        points={miniHexPoints(cx, 56, 33.5)}
                        fill={
                          st === "nectar"
                            ? specimen.colorSecondaryHex
                            : st === "ripe"
                              ? `url(#sample-ripe-${uid})`
                              : "#F5E6BE"
                        }
                        fillOpacity={st === "nectar" ? "0.62" : "0.96"}
                      />
                      <text
                        x={cx}
                        y="60"
                        textAnchor="middle"
                        fill={st === "capped" ? "#3A2411" : "#FFFDF8"}
                        fontFamily="'IBM Plex Mono', monospace"
                        fontSize="8.5"
                        fontWeight="600"
                      >
                        {st === "nectar" ? "FAN" : st === "ripe" ? "CAP" : "SEALED"}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Three stages in the nectar-to-honey teaching model */}
      <div className="flex flex-col justify-center rounded-3xl border border-ink-900/12 bg-cream-50/95 p-5 shadow-sm sm:p-6 lg:col-span-5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-honey-800">
          From a flower to the comb
        </p>
        <h2 className="mt-2 font-serif text-3xl text-ink-950">Three small moments.</h2>

        <div role="group" aria-label="Honey-making moments" className="mt-5 grid grid-cols-3 gap-2">
          {HIVE_MOMENTS.map(({ title: momentTitle, Icon }, index) => {
            const isDone =
              (index === 0 && visitedBlooms.length === 3) ||
              (index === 1 && nectarPassed) ||
              (index === 2 && cappedCount === 3);
            return (
              <button
                key={momentTitle}
                type="button"
                onClick={() => setHiveMoment(index)}
                aria-pressed={hiveMoment === index}
                className={`relative flex min-h-16 flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-xs transition-colors ${
                  hiveMoment === index
                    ? "border-honey-600 bg-honey-200/45 font-semibold text-ink-950"
                    : "border-ink-900/12 bg-cream-100 text-ink-700 hover:bg-cream-200/70"
                }`}
              >
                {isDone && (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-sage-600 text-cream-50">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                )}
                <Icon className="h-4 w-4 text-honey-800" aria-hidden="true" />
                <span>{momentTitle}</span>
              </button>
            );
          })}
        </div>

        <p
          role="status"
          className="mt-5 rounded-2xl bg-cream-100 p-4 text-sm leading-relaxed text-ink-900"
        >
          {currentMoment.caption}
        </p>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-ink-900/10 bg-cream-50 px-3.5 py-2.5 text-xs text-ink-700">
          <span>Typical honey color</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink-950">
            <span
              className="h-3 w-3 rounded-full border border-ink-900/25"
              style={{ backgroundColor: specimen.colorHex }}
              aria-hidden="true"
            />
            {specimen.colorName}
          </span>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-700">
          Explore the general nectar-to-honey process. The interaction is a teaching model.
        </p>
      </div>
    </div>
  );
};
