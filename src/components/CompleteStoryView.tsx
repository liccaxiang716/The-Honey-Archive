import { BotanicalPhotoCredit, HoneyOriginNotes } from "./HoneyOriginNotes";
import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Hexagon, MapPin } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import {
  BeeForagingStudio,
  type BeeStudioLens,
  type CombLabStats,
  type ForagingFieldStats,
} from "./BeeForagingStudio";
import { HoneySensoryChapter } from "./HoneySensoryPanel";
import { HoneyRecipeBook } from "./HoneyRecipeBook";
import { STORY_CHAPTERS, STORY_STEPS } from "../data/storyChapters";
import { StoryChapterNav } from "./StoryChapterNav";
import { StoryJarCover } from "./StoryJarCover";

interface CompleteStoryViewProps {
  specimen: HoneySpecimen;
  initialRecipeId?: string;
  chapterIndex: number;
  onChapterChange: (chapterIdx: number) => void;
  reduceMotion: boolean;
  onBackToArchive: () => void;
}

export const CompleteStoryView: React.FC<CompleteStoryViewProps> = ({
  specimen,
  initialRecipeId,
  chapterIndex,
  onChapterChange,
  reduceMotion,
  onBackToArchive,
}) => {
  const chapterHeadingRef = useRef<HTMLHeadingElement>(null);

  // Chapter 1 state: active landscape pin + visited pins
  const pins = specimen.landscapePins ?? [];
  const [activePinId, setActivePinId] = useState<string>(pins[0]?.id ?? "");
  const [visitedPinIds, setVisitedPinIds] = useState<string[]>(pins[0] ? [pins[0].id] : []);

  // Chapter 2 state: foraging waypoints, auto-play, or skipped/full reveal
  const waypoints = specimen.flightWaypoints ?? [];
  const [activeWaypointIdx, setActiveWaypointIdx] = useState<number>(0);
  const [beeStudioLens, setBeeStudioLens] = useState<BeeStudioLens>("flight");
  const [combStats, setCombStats] = useState<CombLabStats>({
    moisturePct: 78,
    nectarOrBetterCount: 3,
    ripeOrCappedCount: 0,
    cappedCount: 0,
    totalCells: 7,
  });
  const [foragingStats, setForagingStats] = useState<ForagingFieldStats>({
    sampledCount: 0,
    totalBlooms: 6,
    nectarPct: 0,
    waggleActive: false,
    lastSampledLabel: null,
  });

  useEffect(() => {
    chapterHeadingRef.current?.focus({ preventScroll: true });
  }, [chapterIndex]);

  const handleSelectPin = (id: string) => {
    setActivePinId(id);
    setVisitedPinIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const goToChapter = (nextIdx: number) => {
    onChapterChange(nextIdx);
  };

  const activePin = pins.find((p) => p.id === activePinId) ?? pins[0];
  const activeWaypoint = waypoints[activeWaypointIdx] ?? waypoints[0];
  const chapter = STORY_CHAPTERS[chapterIndex] ?? STORY_CHAPTERS[0];
  return (
    <section
      aria-labelledby="story-chapter-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-16 sm:px-6 sm:pt-7"
    >
      <StoryChapterNav chapterIndex={chapterIndex} onChapterChange={goToChapter} />

      <div className="py-6 sm:py-7">
        <p className="mb-3 text-xs text-ink-700">
          {specimen.archiveCode} · {specimen.shortLandscapeTitle} · Sourced varietal story
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-honey-800">
          Chapter 0{chapterIndex + 1} / 05 · {chapter.eyebrow}
        </p>
        <h1
          id="story-chapter-heading"
          ref={chapterHeadingRef}
          tabIndex={-1}
          className="mt-2 max-w-3xl font-serif text-3xl font-semibold leading-tight tracking-tight text-ink-950 outline-none sm:text-4xl"
        >
          {chapter.title} <span className="italic text-honey-800">{chapter.emphasis}</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-700">{chapter.caption}</p>
        {chapterIndex !== STORY_STEPS.jar && (
          <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-honey-800">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-honey-600" aria-hidden="true" />
            {chapter.instruction}
          </p>
        )}
      </div>

      {chapterIndex === STORY_STEPS.jar && (
        <StoryJarCover
          specimen={specimen}
          reduceMotion={reduceMotion}
          onContinue={() => goToChapter(STORY_STEPS.bloom)}
        />
      )}

      {/* ===================================================================== */}
      {/* CHAPTER 02: SURROUNDING FLOWERS & LANDSCAPE                           */}
      {/* ===================================================================== */}
      {chapterIndex === STORY_STEPS.bloom && activePin && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Layered Interactive Meadow Diorama */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-ink-900/15 bg-sage-800 shadow-md">
              <img
                src={specimen.landscapeImageUrl}
                alt={specimen.landscapeImageAlt}
                className={`h-full w-full object-cover ${
                  !reduceMotion ? "transition-transform duration-700 ease-out" : ""
                }`}
                style={{
                  transform: reduceMotion
                    ? undefined
                    : `scale(1.05) translate3d(${(50 - activePin.xPercent) * 0.16}%, ${(50 - activePin.yPercent) * 0.12}%, 0)`,
                }}
              />

              {/* Warm sunlit gradient + layered botanical foreground silhouettes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/65 via-ink-950/12 to-amber-100/20"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 800 550"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Subtle hexagonal survey overlay */}
                <polygon
                  points="68,42 96,58 96,90 68,106 40,90 40,58"
                  fill="none"
                  stroke="#FBF8F1"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                {/* Layered foreground meadow ridge */}
                <path
                  d="M0,485 C190,445 360,515 560,472 C675,448 745,468 800,458 L800,550 L0,550 Z"
                  fill="#232D20"
                  fillOpacity="0.62"
                />
                <path
                  d="M0,512 C240,488 470,532 800,494 L800,550 L0,550 Z"
                  fill="#181511"
                  fillOpacity="0.72"
                />
              </svg>

              {/* Top Overlay Caption */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-ink-950/75 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cream-50 backdrop-blur-xs">
                  02 · White Clover in Bloom
                </span>
                <span className="rounded-full bg-cream-50/90 px-3 py-1 text-xs font-semibold text-ink-900 shadow-xs">
                  Details explored: {visitedPinIds.length}/{pins.length}
                </span>
              </div>

              {/* Clickable Specimen Pins Across the Landscape */}
              {pins.map((pin) => {
                const isSelected = pin.id === activePin.id;
                const isVisited = visitedPinIds.includes(pin.id);
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => handleSelectPin(pin.id)}
                    style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                    aria-label={`Inspect ${pin.code}: ${pin.title}`}
                    aria-pressed={isSelected}
                    className="group absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {!reduceMotion && !isSelected && (
                      <span
                        aria-hidden="true"
                        className="pin-pulse absolute inset-0 rounded-full bg-honey-200"
                      />
                    )}
                    <span
                      className={`relative flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-md transition-all ${
                        isSelected
                          ? "scale-105 border-honey-200 bg-honey-400 text-ink-950 ring-4 ring-honey-200/45"
                          : isVisited
                            ? "border-cream-50/70 bg-ink-950/80 text-cream-50 hover:bg-honey-400 hover:text-ink-950"
                            : "border-cream-50 bg-cream-50/95 text-ink-950 hover:bg-honey-200"
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{pin.code}</span>
                    </span>
                  </button>
                );
              })}

              {/* Bottom Hint */}
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 hidden sm:flex items-center justify-between text-xs text-cream-100/90">
                <span>Choose a marker to inspect the flower, leaves or growing season</span>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider">
                  Trifolium repens
                </span>
              </div>
            </div>

            {/* Mobile-Friendly Zone Quick Selector Pills */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {pins.map((pin) => {
                const isSelected = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => handleSelectPin(pin.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-honey-600 bg-honey-400/30 text-ink-950 font-semibold"
                        : "border-ink-900/15 bg-cream-50/80 text-ink-700 hover:bg-cream-200/70"
                    }`}
                  >
                    <span>{pin.code}:</span>
                    <span>{pin.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single-Focus Botanical Observation Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-ink-900/12 bg-cream-50/95 p-5 sm:p-6 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-sage-800">
                  {activePin.code} · {activePin.zoneLabel}
                </span>
                <span className="rounded-md bg-sage-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-sage-800">
                  Botanical reference
                </span>
              </div>

              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-ink-950">
                {activePin.title}
              </h2>

              {/* Close-up Flower Specimen Image */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-ink-900/12 bg-cream-200 aspect-[16/10]">
                <img
                  src={activePin.imageUrl}
                  alt={activePin.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <BotanicalPhotoCredit imageUrl={activePin.imageUrl} />
              <p className="mt-4 text-sm leading-relaxed text-ink-900">{activePin.caption}</p>

              <div className="mt-3 rounded-xl border border-ink-900/10 bg-cream-100/85 px-3.5 py-2.5 text-xs text-ink-700">
                {activePin.microDetail}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
              <span className="text-xs text-ink-700">From a flower to a flight.</span>
              <button
                type="button"
                onClick={() => goToChapter(STORY_STEPS.hive)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-honey-800"
              >
                <span>Follow the bee</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CHAPTER 03: A BEE'S FORAGING PATH                                     */}
      {/* ===================================================================== */}
      {chapterIndex === STORY_STEPS.hive && activeWaypoint && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Bee Foraging & Comb Ripening Studio */}
          <div className="lg:col-span-7 flex flex-col">
            <BeeForagingStudio
              specimen={specimen}
              waypoints={waypoints}
              activeWaypointIdx={activeWaypointIdx}
              onWaypointChange={setActiveWaypointIdx}
              studioLens={beeStudioLens}
              onStudioLensChange={setBeeStudioLens}
              onCombStatsChange={setCombStats}
              onForagingStatsChange={setForagingStats}
              reduceMotion={reduceMotion}
            />
          </div>

          {/* Synchronized Field & Comb Observation Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-ink-900/12 bg-cream-50/95 p-5 sm:p-6 shadow-sm">
            {beeStudioLens === "flight" ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-honey-800">
                    Stop 0{activeWaypoint.stepNumber} of 0{waypoints.length}
                  </span>
                  <span className="rounded-md bg-honey-200/55 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-900">
                    {activeWaypoint.distanceLabel}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-ink-950">
                  {foragingStats.waggleActive ? "Dancing the Sun’s Bearing" : activeWaypoint.title}
                </h2>

                <div className="mt-4 overflow-hidden rounded-2xl border border-ink-900/12 bg-cream-200 aspect-[16/10]">
                  <img
                    src={activeWaypoint.imageUrl}
                    alt={activeWaypoint.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-900">
                  {foragingStats.waggleActive
                    ? "Inside the dark hive, a returning scout traces a figure-eight waggle run whose angle relative to gravity mirrors the patch’s angle to the sun outside."
                    : activeWaypoint.caption}
                </p>

                <div className="mt-3 rounded-xl border border-sage-600/20 bg-sage-100/65 px-3.5 py-2.5 text-xs text-sage-800">
                  {activeWaypoint.ecologicalNote}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-ink-900/10 bg-cream-100/80 px-3.5 py-2.5 text-xs">
                  <span className="text-ink-700">
                    Crop load:{" "}
                    <strong className="font-semibold text-ink-950">
                      {foragingStats.nectarPct}%
                    </strong>{" "}
                    ({foragingStats.sampledCount}/{foragingStats.totalBlooms} blooms)
                  </span>
                  <button
                    type="button"
                    onClick={() => setBeeStudioLens("comb")}
                    className="inline-flex items-center gap-1 font-semibold text-honey-800 hover:text-ink-950"
                  >
                    <Hexagon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Step into comb →</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-honey-800">
                    Comb Ripening Lab
                  </span>
                  <span className="rounded-md bg-honey-200/55 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-900">
                    ~{combStats.moisturePct}% Moisture
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-ink-950">
                  {combStats.cappedCount === combStats.totalCells
                    ? "Wax-Capped & Naturally Preserved"
                    : combStats.ripeOrCappedCount > 0
                      ? "Fanning Nectar into Ripe Honey"
                      : "Passing Nectar into Six-Sided Wax"}
                </h2>

                <div className="mt-4 overflow-hidden rounded-2xl border border-ink-900/12 bg-cream-200 aspect-[16/10]">
                  <img
                    src={
                      combStats.cappedCount > 0
                        ? (waypoints[3]?.imageUrl ?? activeWaypoint.imageUrl)
                        : (waypoints[0]?.imageUrl ?? activeWaypoint.imageUrl)
                    }
                    alt={
                      combStats.cappedCount > 0
                        ? (waypoints[3]?.imageAlt ?? activeWaypoint.imageAlt)
                        : (waypoints[0]?.imageAlt ?? activeWaypoint.imageAlt)
                    }
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-900">
                  {combStats.cappedCount === combStats.totalCells
                    ? "Once water drops near 17–18%, house bees cap each cell with fresh beeswax—storing the ripened honey inside wax comb."
                    : "Floral nectar arrives mostly as water. House bees add natural enzymes and beat their wings across the comb to evaporate excess moisture."}
                </p>

                <div className="mt-3 rounded-xl border border-sage-600/20 bg-sage-100/65 px-3.5 py-2.5 text-xs text-sage-800">
                  General colony process · Illustrative moisture scale (~78% raw nectar → ~17.5%
                  ripe honey)
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
              <button
                type="button"
                onClick={() => goToChapter(STORY_STEPS.bloom)}
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-ink-700 hover:text-ink-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to the blooms</span>
              </button>

              <button
                type="button"
                onClick={() => goToChapter(STORY_STEPS.senses)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-honey-800"
              >
                <span>Pause for a spoonful</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* CHAPTER 04: COLOR & SENSORY QUALITIES                                 */}
      {/* ===================================================================== */}
      {chapterIndex === STORY_STEPS.senses && (
        <HoneySensoryChapter specimen={specimen} reduceMotion={reduceMotion}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
            <button
              type="button"
              onClick={() => goToChapter(STORY_STEPS.hive)}
              className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-ink-700 hover:text-ink-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back to the comb
            </button>
            <button
              type="button"
              onClick={() => goToChapter(STORY_STEPS.bite)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-honey-800"
            >
              Bring it to the table <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </HoneySensoryChapter>
      )}

      {/* ===================================================================== */}
      {/* CHAPTER 05: SUGGESTED FOOD PAIRING                                    */}
      {/* ===================================================================== */}
      {chapterIndex === STORY_STEPS.bite && (
        <div className="space-y-5">
          <HoneyRecipeBook
            key={specimen.id}
            specimen={specimen}
            initialRecipeId={initialRecipeId}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cream-300 pt-4">
            <button
              type="button"
              onClick={() => goToChapter(STORY_STEPS.senses)}
              className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-ink-700 hover:text-honey-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to your senses
            </button>
            <button
              type="button"
              onClick={onBackToArchive}
              className="min-h-11 rounded-full border border-ink-900/15 bg-cream-50 px-4 py-2 text-xs font-semibold text-ink-900 hover:bg-cream-200"
            >
              Back to the library
            </button>
          </div>
        </div>
      )}
      <HoneyOriginNotes specimen={specimen} />
    </section>
  );
};
