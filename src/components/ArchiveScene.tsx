import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Droplets,
  FileText,
  Flower2,
  Hexagon,
  Info,
  List,
  Scale,
  Sprout,
} from "lucide-react";
import type { FlavorFilterTag, HoneySpecimen } from "../data/honeySpecimens";
import { HoneyJarIllustration } from "./HoneyJarIllustration";
import { HoneycombLandscapeStage } from "./HoneycombLandscapeStage";
import type { HoneyCollection } from "../data/honeyCollections";
import { RegionalCollectionIntro } from "./RegionalCollectionIntro";
import { STORY_STEPS } from "../data/storyChapters";
import { FloralOriginsGuide } from "./HoneyOriginNotes";
import { LIBRARY_BEE_PHOTO } from "../data/libraryPhotos";

interface ArchiveSceneProps {
  collection: HoneyCollection;
  specimens: HoneySpecimen[];
  exploredIds: string[];
  reduceMotion: boolean;
  onSelectSpecimen: (specimen: HoneySpecimen) => void;
  onOpenCompare: () => void;
  onNavigateStory: (chapterIndex: number) => void;
}

type FilterChoice = "all" | FlavorFilterTag;
type LibraryViewMode = "alcove" | "landscape" | "list";

const FILTER_PILLS: { id: FilterChoice; label: string }[] = [
  { id: "all", label: "All" },
  { id: "mild", label: "Mild" },
  { id: "floral", label: "Floral" },
  { id: "fruity", label: "Fruity" },
  { id: "bold", label: "Bold" },
];

export const ArchiveScene: React.FC<ArchiveSceneProps> = ({
  collection,
  specimens,
  exploredIds,
  reduceMotion,
  onSelectSpecimen,
  onOpenCompare,
  onNavigateStory,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterChoice>("all");
  const [viewMode, setViewMode] = useState<LibraryViewMode>("landscape");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const centerJar = specimens.find((item) => item.shelfPosition === "center") ?? specimens[0];
  const shelfOrder = { left: 0, center: 1, right: 2 };
  const orderedJars = [...specimens].sort(
    (a, b) => shelfOrder[a.shelfPosition] - shelfOrder[b.shelfPosition],
  );
  const effectiveViewMode =
    specimens.length === 1
      ? "landscape"
      : specimens.length > 3 && viewMode === "landscape"
        ? "list"
        : viewMode;

  const filteredSpecimens = useMemo(() => {
    return specimens.filter((jar) => {
      return (
        specimens.length === 1 || activeFilter === "all" || jar.filterTags.includes(activeFilter)
      );
    });
  }, [specimens, activeFilter]);

  const matchingIds = useMemo(
    () => new Set(filteredSpecimens.map((item) => item.id)),
    [filteredSpecimens],
  );

  const activePreviewJar = specimens.find((s) => s.id === hoveredId) ?? centerJar;

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: normX * 8, y: normY * 5 });
  };

  const handlePointerLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <section
      aria-labelledby="archive-hero-heading"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-16 sm:px-6 sm:pt-6"
    >
      {/* ===================================================================== */}
      {/* COMPACT OPENING HEADER SO THE HONEY LANDSCAPE LEADS IMMEDIATELY       */}
      {/* ===================================================================== */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <RegionalCollectionIntro collection={collection} honeyCount={specimens.length} />

        <div
          hidden={specimens.length === 1}
          className="flex shrink-0 flex-col items-start gap-2 md:items-end"
        >
          <div
            role="group"
            aria-label="Filter jars by sensory character"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_PILLS.map((pill) => {
              const active = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setActiveFilter(pill.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#8A6832] bg-[#E6CE92] font-semibold text-[#2C1C0D]"
                      : "border-[#CFC0A2] bg-cream-50/85 text-[#553819] hover:bg-[#EFE3C4]"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Library display mode"
            className="inline-flex rounded-xl border border-[#D8C8A6] bg-[#EAE0C5]/90 p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode("landscape")}
              aria-pressed={effectiveViewMode === "landscape"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                effectiveViewMode === "landscape"
                  ? "bg-[#553819] text-[#FFFDF8] shadow-2xs"
                  : "text-[#553819] hover:text-[#2C1C0D]"
              }`}
            >
              <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Landscape</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("alcove")}
              aria-pressed={effectiveViewMode === "alcove"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                effectiveViewMode === "alcove"
                  ? "bg-[#553819] text-[#FFFDF8] shadow-2xs"
                  : "text-[#553819] hover:text-[#2C1C0D]"
              }`}
            >
              <Hexagon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Shelf view</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={effectiveViewMode === "list"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                effectiveViewMode === "list"
                  ? "bg-[#553819] text-[#FFFDF8] shadow-2xs"
                  : "text-[#553819] hover:text-[#2C1C0D]"
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              <span>List view</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MAIN STAGE: HONEYCOMB & HIVE LIBRARY / LANDSCAPE / LIST               */}
      {/* ===================================================================== */}
      <div className="mt-4">
        {effectiveViewMode === "alcove" ? (
          <div className="relative overflow-hidden rounded-3xl border border-honey-600/30 bg-gradient-to-b from-[#FDF8EC]/95 via-[#F6EBCE]/90 to-[#EBDCB7]/88 p-4 sm:p-7 shadow-[0_26px_64px_-28px_rgba(44,28,13,0.34)]">
            {/* Architectural Honeycomb Cells + Woven Skep Hive Sanctuary Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{
                transform: reduceMotion
                  ? undefined
                  : `translate3d(${pointerOffset.x * -1}px, ${pointerOffset.y * -1}px, 0)`,
                transition: reduceMotion ? undefined : "transform 280ms ease-out",
              }}
            >
              <svg
                viewBox="0 0 1200 620"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <radialGradient id="hive-sanctuary-glow" cx="50%" cy="22%" r="55%">
                    <stop offset="0%" stopColor="#F6DC93" stopOpacity="0.62" />
                    <stop offset="60%" stopColor="#E5AF3E" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#DFD0AD" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="comb-cell-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F9E5AA" stopOpacity="0.48" />
                    <stop offset="100%" stopColor="#D89E38" stopOpacity="0.18" />
                  </linearGradient>
                </defs>

                <rect width="1200" height="620" fill="url(#hive-sanctuary-glow)" />

                {/* Recessed Honeycomb Clusters Left & Right */}
                {[
                  "95,55 145,84 145,142 95,171 45,142 45,84",
                  "195,55 245,84 245,142 195,171 145,142 145,84",
                  "145,142 195,171 195,229 145,258 95,229 95,171",
                  "1005,55 1055,84 1055,142 1005,171 955,142 955,84",
                  "1105,55 1155,84 1155,142 1105,171 1055,142 1055,84",
                  "1055,142 1105,171 1105,229 1055,258 1005,229 1005,171",
                ].map((pts, idx) => (
                  <polygon
                    key={idx}
                    points={pts}
                    fill="url(#comb-cell-fill)"
                    stroke="#B6842E"
                    strokeOpacity="0.34"
                    strokeWidth="1.4"
                  />
                ))}

                {/* Three Architectural Honeycomb Alcove Frames */}
                <polygon
                  points="220,95 365,178 365,375 220,458 75,375 75,178"
                  fill="url(#comb-cell-fill)"
                  stroke="#9C732C"
                  strokeOpacity="0.28"
                  strokeWidth="1.4"
                />
                <polygon
                  points="600,48 770,145 770,375 600,472 430,375 430,145"
                  fill="url(#comb-cell-fill)"
                  stroke="#9C732C"
                  strokeOpacity="0.4"
                  strokeWidth="1.7"
                />
                <polygon
                  points="980,95 1125,178 1125,375 980,458 835,375 835,178"
                  fill="url(#comb-cell-fill)"
                  stroke="#9C732C"
                  strokeOpacity="0.28"
                  strokeWidth="1.4"
                />

                {/* Subtle Woven Hive Sanctuary Silhouette Crown at Center Top */}
                <g transform="translate(600, 56)" opacity="0.45">
                  {[
                    { y: -26, rx: 18, ry: 5.5 },
                    { y: -17, rx: 28, ry: 6.5 },
                    { y: -7, rx: 37, ry: 7.5 },
                    { y: 4, rx: 45, ry: 8 },
                    { y: 16, rx: 52, ry: 8.5 },
                  ].map((coil, i) => (
                    <ellipse
                      key={i}
                      cx="0"
                      cy={coil.y}
                      rx={coil.rx}
                      ry={coil.ry}
                      fill="#E5B24C"
                      fillOpacity="0.35"
                      stroke="#8D5218"
                      strokeWidth="1.2"
                    />
                  ))}
                  <path d="M-8,24 L-8,14 C-8,8 8,8 8,14 L8,24 Z" fill="#553819" />
                </g>

                {/* Connecting Comb Ribs */}
                <line x1="365" y1="178" x2="430" y2="145" stroke="#9C732C" strokeOpacity="0.25" />
                <line x1="365" y1="375" x2="430" y2="375" stroke="#9C732C" strokeOpacity="0.25" />
                <line x1="770" y1="145" x2="835" y2="178" stroke="#9C732C" strokeOpacity="0.25" />
                <line x1="770" y1="375" x2="835" y2="375" stroke="#9C732C" strokeOpacity="0.25" />
              </svg>
            </div>

            {/* Three Interactive Honey Jars Framed by Landscapes & Texture Swatches */}
            <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end lg:gap-6">
              {orderedJars.map((jar) => {
                const isFeatured = jar.storyType === "complete";
                const isExplored = exploredIds.includes(jar.id);
                const isHovered = hoveredId === jar.id;
                const isMatched = matchingIds.has(jar.id);

                return (
                  <div
                    key={jar.id}
                    className={`flex flex-col transition-opacity duration-300 ${
                      isFeatured ? "order-first md:order-none md:-translate-y-2" : ""
                    } ${isMatched ? "opacity-100" : "opacity-40"}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSpecimen(jar)}
                      onMouseEnter={() => setHoveredId(jar.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(jar.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={`Open ${jar.name} (${
                        isFeatured ? "Complete 5-chapter story" : "Varietal profile"
                      })`}
                      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border p-4 sm:p-5 text-left transition-all ${
                        isFeatured
                          ? "border-honey-600/55 bg-cream-50/96 shadow-[0_20px_44px_-20px_rgba(168,96,20,0.45)] hover:border-honey-800"
                          : "border-ink-900/14 bg-cream-50/88 shadow-xs hover:border-honey-600/55 hover:bg-cream-50/96"
                      }`}
                    >
                      {/* Top Story Badge & Visited Indicator */}
                      <div className="relative z-10 flex w-full items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            isFeatured
                              ? "border border-honey-600/35 bg-honey-200/60 text-ink-950"
                              : "border border-sage-600/25 bg-sage-100 text-sage-800"
                          }`}
                        >
                          {isFeatured ? (
                            <>
                              <Compass className="h-3.5 w-3.5 text-honey-800" aria-hidden="true" />
                              <span>Complete Story · 5 Steps</span>
                            </>
                          ) : (
                            <>
                              <FileText className="h-3 w-3 text-sage-700" aria-hidden="true" />
                              <span>Short Story</span>
                            </>
                          )}
                        </span>

                        {isExplored ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-sage-800">
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-sage-600"
                              aria-hidden="true"
                            />
                            <span>Visited</span>
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-500">
                            {jar.archiveCode}
                          </span>
                        )}
                      </div>

                      {/* Layered Landscape Arch Behind the Tactile Honey Jar */}
                      <div className="relative mt-3.5 flex flex-col items-center justify-end overflow-hidden rounded-2xl border border-ink-900/10 bg-cream-200/60 pt-5 pb-3">
                        {/* Landscape Photo Backdrop inside Alcove Window */}
                        <img
                          src={jar.landscapeImageUrl}
                          alt={jar.landscapeImageAlt}
                          className={`pointer-events-none absolute inset-0 h-full w-full object-cover opacity-38 ${
                            !reduceMotion
                              ? "transition-transform duration-700 group-hover:scale-105"
                              : ""
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream-50/25 via-cream-100/30 to-cream-50/92"
                        />
                        {/* Layered Botanical Ridge Contour */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 320 90"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full opacity-55"
                        >
                          <path
                            d="M0,48 C75,20 155,64 240,36 C275,24 300,34 320,28 L320,90 L0,90 Z"
                            fill="#556950"
                            fillOpacity="0.28"
                          />
                          <path
                            d="M0,68 C95,48 195,78 320,56 L320,90 L0,90 Z"
                            fill="#DFD0AD"
                            fillOpacity="0.85"
                          />
                        </svg>

                        <div className="relative z-10">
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
                        <div className="relative z-10 mt-0.5 h-1.5 w-32 rounded-full bg-gradient-to-r from-transparent via-ink-900/25 to-transparent" />
                      </div>

                      {/* Specimen Title + Visual Texture & Pour Swatch Row */}
                      <div className="mt-3.5 w-full">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-ink-500">
                            {jar.shortLandscapeTitle}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-800">
                            <span
                              className="h-3 w-3 rounded-full border border-ink-900/25 shadow-2xs"
                              style={{
                                background: `radial-gradient(circle at 35% 35%, ${jar.colorSecondaryHex}, ${jar.colorHex})`,
                              }}
                              aria-hidden="true"
                            />
                            <span>{jar.colorName}</span>
                          </span>
                        </div>

                        <h2 className="mt-1 font-serif text-2xl font-semibold leading-snug text-ink-950 transition-colors group-hover:text-honey-800">
                          {jar.name}
                        </h2>

                        {/* Tactile Honey Texture Preview Strip Inside Each Card */}
                        <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-ink-900/10 bg-cream-100/85 p-2">
                          <img
                            src={jar.honeyMacroUrl}
                            alt={jar.honeyMacroAlt}
                            className="h-10 w-12 shrink-0 rounded-lg border border-ink-900/12 object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1 text-[11px]">
                              <span className="truncate font-semibold text-ink-900">
                                {jar.viscosityLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[11px] text-ink-700">
                              {jar.teaserTags.join(" · ")}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between text-xs font-semibold text-ink-900">
                          <span>{isFeatured ? "Open Story Pop-up" : "Open Varietal Story"}</span>
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                              isFeatured
                                ? "border-honey-600/45 bg-honey-400/35 text-ink-950 group-hover:bg-ink-900 group-hover:text-cream-50"
                                : "border-ink-900/15 bg-cream-100 text-ink-800 group-hover:bg-ink-900 group-hover:text-cream-50"
                            }`}
                          >
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Live Shelf Texture & Landscape Inspector Strip */}
            <div className="relative z-10 mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-ink-900/12 bg-cream-50/92 p-3.5 sm:flex-row sm:items-center sm:px-5">
              <div className="flex items-center gap-3.5">
                <div className="flex -space-x-2 shrink-0">
                  <img
                    src={activePreviewJar.honeyMacroUrl}
                    alt=""
                    className="h-11 w-11 rounded-xl border-2 border-cream-50 object-cover shadow-xs"
                  />
                  <img
                    src={activePreviewJar.landscapeImageUrl}
                    alt=""
                    className="h-11 w-11 rounded-xl border-2 border-cream-50 object-cover shadow-xs"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-950">
                    Shelf Focus: {activePreviewJar.archiveCode} · {activePreviewJar.name}
                  </p>
                  <p className="text-xs text-ink-700">
                    <span className="font-medium text-honey-800">
                      {activePreviewJar.viscosityLabel}
                    </span>{" "}
                    — {activePreviewJar.habitatSummary} · Pairs with{" "}
                    <strong className="font-semibold text-ink-950">
                      {activePreviewJar.pairingHeadline}
                    </strong>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ink-900/20 bg-cream-100 px-4 py-2 text-xs font-semibold text-ink-900 transition-colors hover:bg-ink-900 hover:text-cream-50"
              >
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {specimens.length === 1
                    ? "View tasting notes"
                    : `Compare ${specimens.length} honeys`}
                </span>
              </button>
            </div>
          </div>
        ) : effectiveViewMode === "landscape" ? (
          <HoneycombLandscapeStage
            specimens={specimens}
            matchingIds={matchingIds}
            exploredIds={exploredIds}
            reduceMotion={reduceMotion}
            onSelectSpecimen={onSelectSpecimen}
            onOpenBeeChapter={() => onNavigateStory(STORY_STEPS.hive)}
          />
        ) : (
          <div className="space-y-4">
            {filteredSpecimens.length === 0 ? (
              <div className="rounded-3xl border border-[#DFCEAA] bg-[#FFFDF8] p-10 text-center">
                <p className="font-serif text-2xl text-[#2C1C0D]">
                  No archived jars match that filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("all");
                  }}
                  className="mt-3 rounded-full bg-[#553819] px-4 py-2 text-xs font-semibold text-[#FFFDF8]"
                >
                  Show all collection profiles
                </button>
              </div>
            ) : (
              filteredSpecimens.map((jar) => {
                const isFeatured = jar.storyType === "complete";
                const isVisited = exploredIds.includes(jar.id);
                return (
                  <article
                    key={jar.id}
                    className={`flex flex-col items-center gap-5 rounded-3xl border bg-[#FFFDF8] p-5 shadow-xs transition-all sm:flex-row sm:p-6 ${
                      isFeatured ? "border-[#C49A4E]" : "border-[#E3D5B8]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSpecimen(jar)}
                      aria-label={`Start ${jar.name} ${isFeatured ? "story" : "varietal story"}`}
                      className="shrink-0 rounded-xl transition-colors hover:bg-honey-200/20"
                    >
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
                    </button>

                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isFeatured
                              ? "bg-[#E6CE92]/75 text-[#2C1C0D]"
                              : "bg-sage-100 text-sage-800"
                          }`}
                        >
                          {isFeatured ? (
                            <>
                              <Compass className="h-3 w-3 text-[#8D5218]" aria-hidden="true" />
                              <span>Complete 5-Chapter Story</span>
                            </>
                          ) : (
                            <>
                              <FileText className="h-3 w-3 text-sage-700" aria-hidden="true" />
                              <span>Shorter Varietal Profile</span>
                            </>
                          )}
                        </span>
                        <span className="font-mono text-[11px] text-[#7D6849]">
                          {jar.profileLabel}
                        </span>
                        {isVisited && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-sage-800">
                            <CheckCircle2 className="h-3.5 w-3.5 text-sage-600" />
                            Visited
                          </span>
                        )}
                      </div>

                      <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#2C1C0D]">
                        {jar.name}
                      </h2>
                      <p className="mt-1 text-xs text-[#695339]">
                        {jar.habitatSummary} ·{" "}
                        <span className="font-semibold text-[#2C1C0D]">{jar.colorName}</span>
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
                        {jar.teaserTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-[#EFE4CA]/75 px-2.5 py-0.5 text-xs font-medium text-[#553819]"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="text-xs text-[#7D6849] sm:ml-2">
                          Pairs with{" "}
                          <strong className="text-[#2C1C0D]">{jar.pairingHeadline}</strong>
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSpecimen(jar)}
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#553819] px-4 py-3 text-xs font-semibold text-[#FFFDF8] transition-colors hover:bg-[#3A2512]"
                    >
                      <span>{isFeatured ? "Begin Story" : "Open Profile"}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </article>
                );
              })
            )}
          </div>
        )}
      </div>

      <section
        aria-labelledby="follow-thread-heading"
        className="mt-12 border-t border-cream-300 pt-8 sm:mt-16"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <p className="max-w-52 font-mono text-[11px] uppercase leading-relaxed tracking-[0.17em] text-honey-800">
            There’s a landscape behind every spoonful
          </p>
          <h2
            id="follow-thread-heading"
            className="font-serif text-4xl leading-tight text-ink-950 sm:text-5xl"
          >
            A little curiosity. <span className="italic text-honey-800">Three ways in.</span>
          </h2>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {[
            {
              step: STORY_STEPS.bloom,
              eyebrow: "Start with the landscape",
              title: "Follow the flowers",
              caption: "Meet the real flowers behind the honey.",
              image: specimens[0].landscapePins?.[0]?.imageUrl ?? specimens[0].landscapeImageUrl,
              alt: specimens[0].landscapePins?.[0]?.imageAlt ?? specimens[0].landscapeImageAlt,
              Icon: Flower2,
            },
            {
              step: STORY_STEPS.hive,
              eyebrow: "Forage & ripen in the comb",
              title: "Follow the bee",
              caption: "Visit flowers, carry nectar home, and explore ripening in wax comb.",
              image: LIBRARY_BEE_PHOTO.imageUrl,
              alt: LIBRARY_BEE_PHOTO.imageAlt,
              Icon: Compass,
            },
            {
              step: STORY_STEPS.senses,
              eyebrow: "Make a little time to notice",
              title: "Pause for a spoonful",
              caption: "Explore color, aroma, flavor, mouthfeel and finish.",
              image: specimens[0].honeyMacroUrl,
              alt: specimens[0].honeyMacroAlt,
              Icon: Droplets,
            },
          ].map(({ step, eyebrow, title, caption, image, alt, Icon }) => (
            <button
              key={step}
              type="button"
              onClick={() => onNavigateStory(step)}
              className="group flex overflow-hidden rounded-2xl border border-cream-300 bg-cream-50 text-left transition-colors hover:border-honey-600"
            >
              <img
                src={image}
                alt={alt}
                loading="lazy"
                className="w-24 shrink-0 object-cover sm:w-32"
              />
              <span className="flex flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-7">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-700">
                  {eyebrow}
                </span>
                <span className="mt-3 flex items-center gap-2 font-serif text-2xl leading-tight text-ink-950 sm:text-3xl">
                  <Icon className="h-5 w-5 shrink-0 text-honey-800" aria-hidden="true" />
                  {title}
                </span>
                <span className="mt-2 text-xs leading-relaxed text-ink-700">{caption}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-honey-800">
                  Explore this thread <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-right text-[10px] leading-relaxed text-ink-600">
          Bee photograph:{" "}
          <a
            href={LIBRARY_BEE_PHOTO.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            {LIBRARY_BEE_PHOTO.credit}
          </a>
          {" · "}
          <a
            href={LIBRARY_BEE_PHOTO.licenseUrl}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            CC BY-SA 4.0
          </a>
        </p>
      </section>

      {/* Quick comparison and varietal guide note */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#E3D5B8] bg-[#FFFDF8]/90 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#695339]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8D5218]" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-[#2C1C0D]">A field guide to real honey:</strong>{" "}
            This collection follows documented floral and regional references. Color, flavor and
            texture vary with the harvest. Open the story for its source evidence.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCompare}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#CBB894] bg-[#F6EDD8] px-4 py-2 text-xs font-semibold text-[#3A2512] transition-colors hover:bg-[#553819] hover:text-[#FFFDF8]"
        >
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {specimens.length === 1 ? "View tasting notes" : `Compare ${specimens.length} honeys`}
          </span>
        </button>
      </div>
      <FloralOriginsGuide />
    </section>
  );
};
