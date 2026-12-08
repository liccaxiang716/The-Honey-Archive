import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, X } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { HoneyJarIllustration } from "./HoneyJarIllustration";
import { BotanicalBloom } from "./NaturalHistoryMarks";

interface HoneycombLandscapeStageProps {
  specimens: HoneySpecimen[];
  matchingIds: Set<string>;
  exploredIds: string[];
  reduceMotion: boolean;
  onSelectSpecimen: (specimen: HoneySpecimen) => void;
  onOpenBeeChapter?: () => void;
}

// Helper to generate SVG polygon points for a hexagon
function hexPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

const LEFT_COMB_CELLS = [
  { cx: 52, cy: 175, r: 17 },
  { cx: 83, cy: 175, r: 17 },
  { cx: 114, cy: 175, r: 17 },
  { cx: 68, cy: 202, r: 17 },
  { cx: 99, cy: 202, r: 17 },
  { cx: 130, cy: 202, r: 17 },
  { cx: 161, cy: 202, r: 17 },
  { cx: 52, cy: 229, r: 17 },
  { cx: 83, cy: 229, r: 17 },
  { cx: 114, cy: 229, r: 17 },
  { cx: 145, cy: 229, r: 17 },
  { cx: 176, cy: 229, r: 17 },
  { cx: 207, cy: 229, r: 17 },
  { cx: 99, cy: 256, r: 17 },
  { cx: 130, cy: 256, r: 17 },
  { cx: 161, cy: 256, r: 17 },
  { cx: 192, cy: 256, r: 17 },
];

const RIGHT_COMB_CELLS = [
  { cx: 1020, cy: 205, r: 16 },
  { cx: 1049, cy: 205, r: 16 },
  { cx: 1078, cy: 205, r: 16 },
  { cx: 1107, cy: 205, r: 16 },
  { cx: 1136, cy: 205, r: 16 },
  { cx: 1035, cy: 230, r: 16 },
  { cx: 1064, cy: 230, r: 16 },
  { cx: 1093, cy: 230, r: 16 },
  { cx: 1122, cy: 230, r: 16 },
  { cx: 1151, cy: 230, r: 16 },
  { cx: 1050, cy: 255, r: 16 },
  { cx: 1079, cy: 255, r: 16 },
  { cx: 1108, cy: 255, r: 16 },
  { cx: 1137, cy: 255, r: 16 },
];

const SKEP_FIELD_NOTES = [
  "A honey’s floral source helps shape its aroma, color and tendency to crystallize.",
  "The skep is a traditional beekeeping symbol. Open a jar to explore real flowers and the wax comb where bees store honey.",
  "House bees fan their wings across open comb cells until watery nectar ripens into golden honey.",
];

export const HoneycombLandscapeStage: React.FC<HoneycombLandscapeStageProps> = ({
  specimens,
  matchingIds,
  exploredIds,
  reduceMotion,
  onSelectSpecimen,
  onOpenBeeChapter,
}) => {
  const [hoveredJarId, setHoveredJarId] = useState<string | null>(null);
  // null = panoramic overview; 0, 1, 2 = spotlighted jar index along landscape
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [dragPanX, setDragPanX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [skepNoteIndex, setSkepNoteIndex] = useState<number | null>(null);
  const dragStartRef = useRef<{ x: number; startPan: number; moved: boolean } | null>(null);

  const shelfOrder = { left: 0, center: 1, right: 2 };
  const landscapeJars = [...specimens].sort(
    (a, b) => shelfOrder[a.shelfPosition] - shelfOrder[b.shelfPosition],
  );
  const activeJar =
    hoveredJarId !== null
      ? landscapeJars.find((jar) => jar.id === hoveredJarId)
      : focusedIndex !== null
        ? landscapeJars[focusedIndex]
        : undefined;
  const activeScoutJarIdx = activeJar ? shelfOrder[activeJar.shelfPosition] : null;
  const botanicalKind = activeJar?.flowerType ?? specimens[0].flowerType;

  const handleStepCamera = (delta: number) => {
    setDragPanX(0);
    setFocusedIndex((prev) => {
      if (prev === null) return delta > 0 ? 0 : landscapeJars.length - 1;
      return (prev + delta + landscapeJars.length) % landscapeJars.length;
    });
  };

  const handleResetView = () => {
    setFocusedIndex(null);
    setDragPanX(0);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    if ((e.target as HTMLElement).closest("[data-camera-control]")) return;
    dragStartRef.current = { x: e.clientX, startPan: dragPanX, moved: false };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || reduceMotion) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) {
      dragStartRef.current.moved = true;
    }
    const clamped = Math.max(-75, Math.min(75, dragStartRef.current.startPan + dx * 0.35));
    setDragPanX(clamped);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    window.setTimeout(() => {
      if (dragStartRef.current) dragStartRef.current.moved = false;
    }, 0);
  };

  // Gentle horizontal pan/turn transform when stepping with <- / -> or dragging gently
  const getCameraStyle = (): React.CSSProperties => {
    if (reduceMotion) {
      return {
        transform: "scale(1) translate3d(0%, 0%, 0)",
        transition: "none",
      };
    }
    const panMap = { left: 5.5, center: 0, right: -5.5 };
    const focusedJar = focusedIndex !== null ? landscapeJars[focusedIndex] : undefined;
    const stepShiftPct = focusedJar ? panMap[focusedJar.shelfPosition] : 0;
    const scaleVal = focusedIndex !== null || Math.abs(dragPanX) > 4 ? 1.04 : 1.015;
    return {
      transform: `scale(${scaleVal}) translate3d(calc(${stepShiftPct}% + ${dragPanX}px), 0px, 0)`,
      transition: isDragging ? "none" : "transform 580ms cubic-bezier(0.22, 1, 0.36, 1)",
    };
  };

  // Coordinates (% within desktop stage) matching the reference landscape composition
  const desktopPositions = {
    left: { left: "19.5%", top: "56%" },
    center: { left: "45.5%", top: "39%" },
    right: { left: "79.5%", top: "45%" },
  };

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[#D8C396] bg-[#F4D688] shadow-[0_24px_54px_-26px_rgba(68,43,15,0.34)]">
      {/* Floating Top-Left Pill: THE HONEY LANDSCAPE */}
      <div className="pointer-events-none absolute top-4 left-4 z-30 sm:top-5 sm:left-5">
        <span className="inline-block rounded-full border border-[#E6D5B2] bg-[#FCF6E6]/96 px-4 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#4B351B] shadow-xs">
          The Honey Landscape
        </span>
      </div>

      {/* Floating Top-Right Camera Control Pill: <- Reset view -> */}
      <div
        data-camera-control
        hidden={landscapeJars.length < 2}
        className="absolute top-4 right-4 z-30 flex items-center gap-1 rounded-xl border border-[#C8B282] bg-[#FAF2DE]/95 px-2.5 py-1.5 shadow-xs sm:top-5 sm:right-5 sm:px-3.5"
      >
        <button
          type="button"
          onClick={() => handleStepCamera(-1)}
          aria-label="Focus previous honey jar in landscape"
          className="rounded-lg p-1.5 text-[#5B4124] transition-colors hover:bg-[#EFE3C4]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleResetView}
          className={`px-3 py-1 text-xs sm:text-sm font-medium transition-colors rounded-md ${
            focusedIndex === null && Math.abs(dragPanX) < 3
              ? "text-[#6E5739]"
              : "text-[#3A2512] font-semibold hover:bg-[#EFE3C4]"
          }`}
        >
          Reset view
        </button>
        <button
          type="button"
          onClick={() => handleStepCamera(1)}
          aria-label="Focus next honey jar in landscape"
          className="rounded-lg p-1.5 text-[#5B4124] transition-colors hover:bg-[#EFE3C4]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* ===================================================================== */}
      {/* ILLUSTRATED HONEYCOMB LANDSCAPE DIORAMA                               */}
      {/* ===================================================================== */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`relative min-h-[580px] sm:min-h-[635px] lg:min-h-[670px] w-full overflow-hidden ${
          !reduceMotion ? (isDragging ? "cursor-grabbing" : "cursor-grab") : ""
        }`}
      >
        <div style={getCameraStyle()} className="absolute inset-0 h-full w-full">
          <svg
            viewBox="0 0 1200 650"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sky-golden-hour" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FDF4DA" />
                <stop offset="42%" stopColor="#F7E0A3" />
                <stop offset="100%" stopColor="#EBC064" />
              </linearGradient>

              <linearGradient id="valley-floor" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#F4CE76" />
                <stop offset="52%" stopColor="#ECC164" />
                <stop offset="100%" stopColor="#E2B04D" />
              </linearGradient>

              <linearGradient id="distant-hill-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E7BF68" />
                <stop offset="100%" stopColor="#C89337" />
              </linearGradient>

              <linearGradient id="comb-wall-shade" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E69E3A" />
                <stop offset="60%" stopColor="#C4741D" />
                <stop offset="100%" stopColor="#9A5110" />
              </linearGradient>

              <linearGradient id="skep-straw" x1="20%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#E7BD6C" />
                <stop offset="55%" stopColor="#BA8334" />
                <stop offset="100%" stopColor="#7C4E18" />
              </linearGradient>

              <linearGradient id="cascade-water" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#F6C86A" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#D68B29" stopOpacity="0.85" />
              </linearGradient>

              {/* Organic Painterly Canvas Grain Filter */}
              <filter id="beeswax-canvas-relief" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.035 0.09"
                  numOctaves="3"
                  seed="11"
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values="0 0 0 0 0.96  0 0 0 0 0.84  0 0 0 0 0.52  0 0 0 0.16 0"
                />
              </filter>
            </defs>

            {/* 1. Warm Sky & Painterly Clouds */}
            <rect width="1200" height="650" fill="url(#sky-golden-hour)" />
            <g fill="#FFFDF6" fillOpacity="0.65">
              <path d="M90,108 C115,72 175,68 208,95 C238,70 298,74 322,106 C355,104 378,125 372,145 L72,145 C62,126 72,110 90,108 Z" />
              <path d="M430,86 C462,54 522,56 552,84 C584,64 640,72 658,104 L408,104 Z" />
              <path d="M880,96 C912,68 968,70 996,96 C1026,78 1076,84 1094,114 L856,114 Z" />
            </g>

            {/* 2. Distant Sunlit Rolling Hills */}
            <path
              d="M0,210 C120,142 260,145 390,215 C495,148 635,145 760,205 C895,155 1065,152 1200,202 L1200,360 L0,360 Z"
              fill="url(#distant-hill-gold)"
            />
            {/* Midground Olive & Meadow Hills */}
            <path
              d="M295,232 C415,196 530,206 645,252 L260,262 Z"
              fill="#8B8D46"
              fillOpacity="0.72"
            />
            <path
              d="M580,248 C705,186 855,188 995,248 L995,330 L560,330 Z"
              fill="#7A8241"
              fillOpacity="0.82"
            />

            {/* 3. Left & Right Sculpted Honeycomb Ridges */}
            {/* Left Honeycomb Formation */}
            <path
              d="M0,140 C95,136 185,172 258,236 L245,310 L0,325 Z"
              fill="url(#comb-wall-shade)"
            />
            <g>
              {LEFT_COMB_CELLS.map((c, idx) => (
                <g key={`lc-${idx}`}>
                  <polygon
                    points={hexPoints(c.cx, c.cy, c.r)}
                    fill="#A65A14"
                    stroke="#F4C56A"
                    strokeWidth="2.4"
                  />
                  <polygon
                    points={hexPoints(c.cx + 1.5, c.cy + 2, c.r * 0.68)}
                    fill="#7D3E09"
                    fillOpacity="0.65"
                  />
                </g>
              ))}
            </g>

            {/* Right Honeycomb Formation */}
            <path
              d="M965,245 C1030,185 1112,165 1200,162 L1200,330 L955,320 Z"
              fill="url(#comb-wall-shade)"
            />
            <g>
              {RIGHT_COMB_CELLS.map((c, idx) => (
                <g key={`rc-${idx}`}>
                  <polygon
                    points={hexPoints(c.cx, c.cy, c.r)}
                    fill="#A65A14"
                    stroke="#F4C56A"
                    strokeWidth="2.2"
                  />
                  <polygon
                    points={hexPoints(c.cx - 1, c.cy + 2, c.r * 0.66)}
                    fill="#7D3E09"
                    fillOpacity="0.65"
                  />
                </g>
              ))}
            </g>

            {/* Botanical Moss & Shrubbery Along Comb Crests */}
            <g fill="#5C6B33">
              <path d="M165,176 C178,158 205,162 214,182 C228,175 245,184 248,200 L158,198 Z" />
              <path d="M250,238 C268,218 298,222 310,245 L242,252 Z" />
              <path d="M950,248 C968,226 998,228 1012,250 Z" />
            </g>

            {/* 4. Golden Valley Floor & Terraces */}
            <path
              d="M0,295 C220,262 435,286 655,268 C865,250 1045,274 1200,296 L1200,650 L0,650 Z"
              fill="url(#valley-floor)"
            />
            {/* Soft sandy sunlit dunes & paths */}
            <path
              d="M120,435 C340,382 590,392 845,438 C985,462 1105,455 1200,440 L1200,650 L0,650 L0,455 Z"
              fill="#F3CA74"
              fillOpacity="0.68"
            />
            <path
              d="M260,540 C510,492 765,512 1060,556 L1200,650 L0,650 Z"
              fill="#F7D78B"
              fillOpacity="0.55"
            />
            {/* Painterly Impasto Brushwork Relief Over Golden Ground */}
            <path
              d="M0,295 C220,262 435,286 655,268 C865,250 1045,274 1200,296 L1200,650 L0,650 Z"
              filter="url(#beeswax-canvas-relief)"
            />
            {/* Non-repeating organic sunlit ridge contours across the valley */}
            <g fill="#FBE5AC" fillOpacity="0.34">
              <path d="M40,488 C165,468 295,482 415,498 C295,508 165,506 40,488 Z" />
              <path d="M510,452 C655,434 790,446 920,464 C785,472 645,470 510,452 Z" />
              <path d="M210,592 C390,568 585,576 765,598 C575,612 385,610 210,592 Z" />
              <path d="M820,562 C945,545 1065,552 1170,568 C1055,580 935,578 820,562 Z" />
            </g>
            <g
              stroke="#FCE8B2"
              strokeOpacity="0.45"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M55,565 Q130,554 215,568" />
              <path d="M355,585 Q445,572 535,584" />
              <path d="M620,495 Q710,484 795,498" />
              <path d="M855,595 Q950,582 1045,596" />
            </g>

            {/* 5. Sunlit Cascade & Winding Stream */}
            <g>
              {/* Waterfall stream */}
              <path d="M312,238 L368,238 L398,308 L334,308 Z" fill="url(#cascade-water)" />
              <g stroke="#FFFDF8" strokeWidth="1.6" strokeOpacity="0.78">
                <line x1="326" y1="242" x2="348" y2="304" />
                <line x1="342" y1="240" x2="366" y2="305" />
                <line x1="358" y1="242" x2="384" y2="304" />
              </g>
              {/* Winding pool ripples */}
              <path
                d="M334,308 C395,318 425,335 375,352 C335,366 365,382 438,392 C370,398 308,382 315,358 C320,338 352,326 334,308 Z"
                fill="#FFF8DF"
                fillOpacity="0.65"
              />
              {/* River stones */}
              <ellipse cx="316" cy="306" rx="22" ry="11" fill="#7D6B52" />
              <ellipse cx="340" cy="313" rx="15" ry="8" fill="#968266" />
              <ellipse cx="404" cy="307" rx="18" ry="9" fill="#75644D" />
            </g>

            {/* 6. Traditional Woven Straw Skep Beehive on Knoll (x=735, y=215) */}
            <g transform="translate(735, 218)">
              {/* Grassy knoll cushion */}
              <ellipse cx="0" cy="64" rx="108" ry="24" fill="#6F7D3B" fillOpacity="0.82" />
              <ellipse cx="0" cy="68" rx="92" ry="15" fill="#526028" fillOpacity="0.55" />
              {/* Stacked braided straw coils from top dome to wide base */}
              {[
                { y: -48, rx: 22, ry: 8 },
                { y: -36, rx: 36, ry: 9.5 },
                { y: -22, rx: 49, ry: 10.5 },
                { y: -7, rx: 60, ry: 11.5 },
                { y: 9, rx: 69, ry: 12 },
                { y: 26, rx: 76, ry: 12.5 },
                { y: 44, rx: 82, ry: 13 },
              ].map((coil, i) => (
                <g key={i}>
                  <ellipse
                    cx="0"
                    cy={coil.y}
                    rx={coil.rx}
                    ry={coil.ry}
                    fill="url(#skep-straw)"
                    stroke="#6B4114"
                    strokeWidth="1.4"
                  />
                  <path
                    d={`M ${-coil.rx * 0.72} ${coil.y - 2} Q 0 ${coil.y - coil.ry * 0.75} ${coil.rx * 0.72} ${coil.y - 2}`}
                    fill="none"
                    stroke="#F7D993"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  {/* Woven diagonal straw twist texture ticks */}
                  {[-0.55, -0.28, 0, 0.28, 0.55].map((t, ti) => (
                    <line
                      key={ti}
                      x1={coil.rx * t - 4}
                      y1={coil.y - coil.ry * 0.55}
                      x2={coil.rx * t + 4}
                      y2={coil.y + coil.ry * 0.55}
                      stroke="#6B4114"
                      strokeOpacity="0.38"
                      strokeWidth="1.3"
                    />
                  ))}
                </g>
              ))}
              {/* Skep top cap */}
              <ellipse
                cx="0"
                cy="-57"
                rx="11"
                ry="5"
                fill="#C89240"
                stroke="#6B4114"
                strokeWidth="1.3"
              />
              {/* Arched dark hive doorway */}
              <path
                d="M-14,56 L-14,38 C-14,27 14,27 14,38 L14,56 Z"
                fill="#2D1A0B"
                stroke="#6B4114"
                strokeWidth="1.5"
              />
            </g>

            {/* 7. Overhanging Leafy Blossom Bough (Top Center-Right) */}
            <g>
              <path
                d="M565,0 C635,34 735,44 865,24 M695,32 C730,58 775,72 825,76"
                fill="none"
                stroke="#5A3E20"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Olive botanical leaves */}
              {[
                { x: 590, y: 18, rot: 25 },
                { x: 622, y: 34, rot: -18 },
                { x: 668, y: 38, rot: 20 },
                { x: 760, y: 42, rot: 32 },
                { x: 805, y: 64, rot: 14 },
                { x: 848, y: 32, rot: -22 },
                { x: 888, y: 20, rot: 18 },
              ].map((lf, idx) => (
                <ellipse
                  key={idx}
                  cx={lf.x}
                  cy={lf.y}
                  rx="18"
                  ry="8"
                  transform={`rotate(${lf.rot} ${lf.x} ${lf.y})`}
                  fill="#687838"
                  stroke="#424E21"
                  strokeWidth="1"
                />
              ))}
              {/* Five-petal cream blossoms along bough & knoll */}
              {[
                { x: 648, y: 42, s: 1 },
                { x: 828, y: 82, s: 0.95 },
                { x: 632, y: 266, s: 0.78 },
                { x: 804, y: 282, s: 0.78 },
                { x: 182, y: 288, s: 1.05 },
              ].map((fl, idx) => (
                <g key={idx} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.s})`}>
                  {[0, 72, 144, 216, 288].map((deg) => (
                    <ellipse
                      key={deg}
                      cx="0"
                      cy="-9"
                      rx="5.5"
                      ry="8"
                      transform={`rotate(${deg})`}
                      fill="#FFFDF6"
                      stroke="#D7C39A"
                      strokeWidth="0.8"
                    />
                  ))}
                  <circle cx="0" cy="0" r="4.2" fill="#E39E2B" />
                </g>
              ))}
            </g>

            {/* 8. Foreground Botanical Wildflower Clusters (Left & Right Corners) */}
            {/* Left Botanical Corner */}
            <g>
              <path
                d="M36,650 Q62,530 48,430 M78,650 Q96,545 124,475 M18,650 Q32,575 14,515"
                fill="none"
                stroke="#4F5E2B"
                strokeWidth="3"
              />
              {/* Flowers match the featured regional honey. */}
              <g transform="translate(142, 232)">
                <BotanicalBloom kind={botanicalKind} />
              </g>
              <g transform="translate(52, 425)">
                <BotanicalBloom kind={botanicalKind} />
              </g>
            </g>

            {/* Right Botanical Corner */}
            <g>
              <path
                d="M1155,650 Q1125,525 1142,418 M1112,650 Q1092,555 1058,485 M1182,650 Q1168,560 1188,495"
                fill="none"
                stroke="#4F5E2B"
                strokeWidth="3.2"
              />
              {/* Matching flowers at the right edge. */}
              {[
                { x: 1138, y: 418, s: 1.15 },
                { x: 1058, y: 482, s: 0.95 },
                { x: 874, y: 266, s: 0.85 },
              ].map((cl, idx) => (
                <g key={idx} transform={`translate(${cl.x}, ${cl.y}) scale(${cl.s})`}>
                  <BotanicalBloom kind={botanicalKind} />
                </g>
              ))}
            </g>

            {/* 9. Two Illustrated Honeybees Hovering Near the Skep */}
            <g className={reduceMotion ? "" : "bee-hover-motion"}>
              <g transform="translate(632, 198) rotate(-18)">
                <ellipse
                  cx="-4"
                  cy="-8"
                  rx="9"
                  ry="5"
                  transform="rotate(-25 -4 -8)"
                  fill="#FFFDF8"
                  fillOpacity="0.9"
                  stroke="#4A3219"
                  strokeWidth="1"
                />
                <ellipse
                  cx="5"
                  cy="-7"
                  rx="8"
                  ry="4.5"
                  transform="rotate(20 5 -7)"
                  fill="#FFFDF8"
                  fillOpacity="0.85"
                  stroke="#4A3219"
                  strokeWidth="1"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="10"
                  ry="6"
                  fill="#DDA03A"
                  stroke="#2E1C0C"
                  strokeWidth="1.2"
                />
                <path
                  d="M-3 -5.5 L-3 5.5 M2 -5.8 L2 5.8 M6 -4.5 L6 4.5"
                  stroke="#2E1C0C"
                  strokeWidth="1.8"
                />
                <circle cx="-10" cy="0" r="3.8" fill="#2E1C0C" />
              </g>

              <g transform="translate(838, 194) rotate(14) scale(0.9)">
                <ellipse
                  cx="-4"
                  cy="-8"
                  rx="9"
                  ry="4.8"
                  transform="rotate(-20 -4 -8)"
                  fill="#FFFDF8"
                  fillOpacity="0.9"
                  stroke="#4A3219"
                  strokeWidth="1"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="9.5"
                  ry="5.5"
                  fill="#D69430"
                  stroke="#2E1C0C"
                  strokeWidth="1.2"
                />
                <path d="M-2 -5 L-2 5 M3 -5 L3 5" stroke="#2E1C0C" strokeWidth="1.8" />
                <circle cx="9.5" cy="0" r="3.5" fill="#2E1C0C" />
              </g>
            </g>

            {/* 10. Subtle Golden Scout-Bee Thread From Skep to Active Jar */}
            {activeScoutJarIdx !== null && activeScoutJarIdx >= 0 && (
              <g pointerEvents="none">
                {activeScoutJarIdx === 0 && (
                  <>
                    <path
                      d="M 728,266 C 590,295 405,305 244,342"
                      fill="none"
                      stroke="#FFFDF6"
                      strokeOpacity="0.82"
                      strokeWidth="2.2"
                      strokeDasharray="6 6"
                    />
                    <g transform="translate(468, 304) rotate(-168) scale(0.78)">
                      <ellipse
                        cx="-3"
                        cy="-6"
                        rx="8"
                        ry="4"
                        transform="rotate(-22 -3 -6)"
                        fill="#FFFDF8"
                        stroke="#4A3219"
                        strokeWidth="1"
                      />
                      <ellipse
                        cx="0"
                        cy="0"
                        rx="8.5"
                        ry="5"
                        fill="#DDA03A"
                        stroke="#2E1C0C"
                        strokeWidth="1.2"
                      />
                      <circle cx="8.5" cy="0" r="3" fill="#2E1C0C" />
                    </g>
                  </>
                )}
                {activeScoutJarIdx === 1 && (
                  <>
                    <path
                      d="M 724,258 C 668,208 612,202 558,236"
                      fill="none"
                      stroke="#FFFDF6"
                      strokeOpacity="0.85"
                      strokeWidth="2.2"
                      strokeDasharray="6 6"
                    />
                    <g transform="translate(642, 214) rotate(-192) scale(0.78)">
                      <ellipse
                        cx="-3"
                        cy="-6"
                        rx="8"
                        ry="4"
                        transform="rotate(-22 -3 -6)"
                        fill="#FFFDF8"
                        stroke="#4A3219"
                        strokeWidth="1"
                      />
                      <ellipse
                        cx="0"
                        cy="0"
                        rx="8.5"
                        ry="5"
                        fill="#DDA03A"
                        stroke="#2E1C0C"
                        strokeWidth="1.2"
                      />
                      <circle cx="8.5" cy="0" r="3" fill="#2E1C0C" />
                    </g>
                  </>
                )}
                {activeScoutJarIdx === 2 && (
                  <>
                    <path
                      d="M 748,262 C 818,224 888,232 946,272"
                      fill="none"
                      stroke="#FFFDF6"
                      strokeOpacity="0.85"
                      strokeWidth="2.2"
                      strokeDasharray="6 6"
                    />
                    <g transform="translate(852, 240) rotate(14) scale(0.78)">
                      <ellipse
                        cx="-3"
                        cy="-6"
                        rx="8"
                        ry="4"
                        transform="rotate(-22 -3 -6)"
                        fill="#FFFDF8"
                        stroke="#4A3219"
                        strokeWidth="1"
                      />
                      <ellipse
                        cx="0"
                        cy="0"
                        rx="8.5"
                        ry="5"
                        fill="#DDA03A"
                        stroke="#2E1C0C"
                        strokeWidth="1.2"
                      />
                      <circle cx="8.5" cy="0" r="3" fill="#2E1C0C" />
                    </g>
                  </>
                )}
              </g>
            )}

            {/* Foreground Grass Tufts Along Bottom Border */}
            <g fill="#6E793B" stroke="#475122" strokeWidth="1.1">
              <path d="M112,650 L94,606 L116,642 L118,595 L126,642 L148,610 L132,650 Z" />
              <path d="M975,650 L956,608 L978,642 L984,596 L992,642 L1014,612 L996,650 Z" />
              <path d="M518,650 L508,622 L522,644 L528,616 L534,650 Z" />
            </g>
          </svg>

          {/* ================================================================= */}
          {/* DESKTOP INTERACTIVE JARS ON HEXAGONAL PLINTHS                     */}
          {/* ================================================================= */}
          <div className="hidden md:block">
            {/* Interactive Skep Hive & Scout Bees Field Note Trigger */}
            <div
              data-camera-control
              style={{ left: "61.2%", top: "32.5%" }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onClick={() => {
                  if (dragStartRef.current?.moved) return;
                  setSkepNoteIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % SKEP_FIELD_NOTES.length,
                  );
                }}
                aria-label="Inspect the woven skep beehive and scout bees"
                aria-expanded={skepNoteIndex !== null}
                className="group relative flex h-24 w-28 items-end justify-center rounded-full focus:outline-none"
              >
                <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-[#C8A968] bg-[#FFFDF6]/92 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#4B351B] opacity-85 shadow-2xs transition-all group-hover:scale-105 group-hover:border-[#8D5218] group-hover:opacity-100">
                  <Compass className="h-2.5 w-2.5 text-[#8D5218]" aria-hidden="true" />
                  <span>Skep Hive</span>
                </span>
              </button>

              {skepNoteIndex !== null && (
                <div
                  role="status"
                  className="absolute top-full left-1/2 z-30 mt-1.5 w-64 -translate-x-1/2 rounded-2xl border border-[#C8AE78] bg-[#FFFDF8]/98 p-3.5 text-left shadow-lg"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-widest text-[#8D5218]">
                      Scout Note 0{skepNoteIndex + 1}/03
                    </span>
                    <button
                      type="button"
                      onClick={() => setSkepNoteIndex(null)}
                      aria-label="Close skep note"
                      className="rounded-full p-0.5 text-[#695339] hover:bg-[#EFE4CA] hover:text-[#2C1C0D]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2C1C0D]">
                    {SKEP_FIELD_NOTES[skepNoteIndex]}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#E6D8BA] pt-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() =>
                        setSkepNoteIndex((prev) => ((prev ?? 0) + 1) % SKEP_FIELD_NOTES.length)
                      }
                      className="font-medium text-[#695339] hover:text-[#2C1C0D]"
                    >
                      Next note
                    </button>
                    {onOpenBeeChapter && (
                      <button
                        type="button"
                        onClick={() => {
                          setSkepNoteIndex(null);
                          onOpenBeeChapter();
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#8D5218] hover:text-[#2C1C0D]"
                      >
                        <span>Fly the loop</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {landscapeJars.map((jar, idx) => {
              const pos = desktopPositions[jar.shelfPosition];
              const isFeatured = jar.storyType === "complete";
              const isHovered = hoveredJarId === jar.id || focusedIndex === idx;
              const isMatched = matchingIds.has(jar.id);
              const isVisited = exploredIds.includes(jar.id);

              return (
                <div
                  key={jar.id}
                  style={{ left: pos.left, top: pos.top }}
                  className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${
                    isMatched ? "opacity-100" : "opacity-35"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (dragStartRef.current?.moved) return;
                      onSelectSpecimen(jar);
                    }}
                    onMouseEnter={() => setHoveredJarId(jar.id)}
                    onMouseLeave={() => setHoveredJarId(null)}
                    onFocus={() => setHoveredJarId(jar.id)}
                    onBlur={() => setHoveredJarId(null)}
                    aria-label={`Open ${jar.name} (${
                      isFeatured ? "Five-chapter story" : "Varietal profile"
                    })`}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    {/* Jar + Isometric Hexagonal Golden Tile Pedestal */}
                    <div className="relative flex flex-col items-center">
                      <div className="relative z-10 -mb-11">
                        <HoneyJarIllustration
                          archiveCode={jar.archiveCode}
                          monogram={jar.monogram}
                          referenceSubline={jar.referenceSubline}
                          shape={jar.jarShape}
                          colorHex={jar.colorHex}
                          colorSecondaryHex={jar.colorSecondaryHex}
                          colorShadowHex={jar.colorShadowHex}
                          isHovered={isHovered}
                          size="md"
                          reduceMotion={reduceMotion}
                          showLidBee={isFeatured}
                        />
                      </div>

                      {/* Isometric Hexagonal Sand Pedestal */}
                      <svg
                        viewBox="0 0 220 70"
                        className="h-16 w-52 drop-shadow-[0_10px_12px_rgba(78,49,14,0.24)]"
                        aria-hidden="true"
                      >
                        <polygon
                          points="110,8 204,28 168,58 52,58 16,28"
                          fill={isHovered ? "#F7E5B4" : "#ECD08B"}
                          stroke="#C59D4E"
                          strokeWidth="1.5"
                        />
                        <polyline
                          points="16,28 52,58 168,58 204,28"
                          fill="none"
                          stroke="#AD8235"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {/* Crisp White Archival Plaque Card Below Plinth */}
                    <div
                      className={`mt-1.5 w-52 lg:w-56 rounded-2xl border bg-[#FDF9F0]/98 px-5 py-4 shadow-[0_14px_30px_-14px_rgba(44,28,13,0.34)] transition-all ${
                        isHovered
                          ? "border-[#8D5218] ring-2 ring-[#E5AF3E]/45 -translate-y-0.5"
                          : "border-[#E5D7B8]"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A7557]">
                        <span>{jar.archiveCode}</span>
                        {isVisited && (
                          <CheckCircle2
                            className="h-3 w-3 text-sage-600 shrink-0"
                            aria-label="Visited"
                          />
                        )}
                      </div>

                      <h3 className="mt-1 font-serif text-[1.7rem] font-medium leading-[1.12] text-[#2C1C0D] group-hover:text-[#8D5218]">
                        {jar.shortLandscapeTitle}
                      </h3>

                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#6B5437] group-hover:text-[#2C1C0D]">
                        <span>Follow its story</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* =================================================================== */}
        {/* MOBILE RESPONSIVE CARDS OVER ILLUSTRATED HONEYCOMB LANDSCAPE        */}
        {/* =================================================================== */}
        <div className="relative z-20 grid grid-cols-1 gap-4 px-4 pt-16 pb-6 md:hidden">
          {landscapeJars.map((jar, idx) => {
            const isFeatured = jar.storyType === "complete";
            const isMatched = matchingIds.has(jar.id);
            const isSpotlighted = focusedIndex === idx;
            const isVisited = exploredIds.includes(jar.id);

            return (
              <button
                key={jar.id}
                type="button"
                onClick={() => onSelectSpecimen(jar)}
                className={`flex items-center gap-4 rounded-2xl border bg-[#FFFDF8]/95 p-3.5 text-left shadow-md backdrop-blur-xs transition-all ${
                  !isMatched ? "opacity-45" : "opacity-100"
                } ${
                  isSpotlighted || isFeatured
                    ? "border-[#8D5218] ring-2 ring-[#E5AF3E]/40"
                    : "border-[#E4D5B7]"
                }`}
              >
                <div className="shrink-0">
                  <HoneyJarIllustration
                    archiveCode={jar.archiveCode}
                    monogram={jar.monogram}
                    referenceSubline={jar.referenceSubline}
                    shape={jar.jarShape}
                    colorHex={jar.colorHex}
                    colorSecondaryHex={jar.colorSecondaryHex}
                    colorShadowHex={jar.colorShadowHex}
                    size="sm"
                    reduceMotion={reduceMotion}
                    showLidBee={isFeatured}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8A7557]">
                    <span>{jar.archiveCode}</span>
                    <span>·</span>
                    <span className={isFeatured ? "font-semibold text-[#8D5218]" : ""}>
                      {isFeatured ? "5-Part Story" : "Varietal Profile"}
                    </span>
                    {isVisited && <CheckCircle2 className="h-3 w-3 text-sage-600" />}
                  </div>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#2C1C0D]">
                    {jar.shortLandscapeTitle}
                  </h3>
                  <p className="text-xs text-[#695339]">{jar.subtitle}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {jar.teaserTags.slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[#EFE4CA]/80 px-2 py-0.5 text-[11px] font-medium text-[#553819]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Caption Strip Matching Reference Frame */}
      <div className="flex flex-col justify-between gap-1.5 border-t border-[#DFCEAA] bg-[#FAF3E1] px-4 py-3 text-xs text-[#695339] sm:flex-row sm:items-center sm:px-6">
        <span>
          {specimens.length === 1
            ? "Open the jar. Follow the flowers. Take time to taste."
            : "Drag gently to pan. Choose a jar. Follow its bee."}
        </span>
        <span className="text-[11px] text-[#7D6849]">
          Illustrative landscape & jar colors · Not a geographic map
        </span>
      </div>
    </div>
  );
};
