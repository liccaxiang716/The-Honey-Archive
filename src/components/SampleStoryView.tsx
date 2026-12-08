import { BotanicalPhotoCredit, HoneyOriginNotes } from "./HoneyOriginNotes";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Flower2, MapPin } from "lucide-react";
import { type HoneySpecimen } from "../data/honeySpecimens";
import { STORY_STEPS } from "../data/storyChapters";
import { HoneySensoryChapter } from "./HoneySensoryPanel";
import { HoneyRecipeBook } from "./HoneyRecipeBook";
import { SampleHiveVignette } from "./SampleHiveVignette";
import { StoryJarCover } from "./StoryJarCover";
import { StoryChapterNav } from "./StoryChapterNav";

interface SampleStoryViewProps {
  specimen: HoneySpecimen;
  initialRecipeId?: string;
  chapterIndex: number;
  reduceMotion: boolean;
  onChapterChange: (index: number) => void;
  onBackToArchive: () => void;
}

export function SampleStoryView({
  specimen,
  initialRecipeId,
  chapterIndex,
  reduceMotion,
  onChapterChange,
  onBackToArchive,
}: SampleStoryViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [landscapeFocus, setLandscapeFocus] = useState<"horizon" | "margin">("horizon");
  const chapterTitles = [
    [specimen.shortLandscapeTitle + ".", "From bloom to bite."],
    ["Before the spoonful,", "a place to begin."],
    ["A small flight.", "A shared reserve."],
    ["Slow down.", "Notice a little more."],
    ["A honey for your table.", "A recipe to make your own."],
  ];
  const [title, emphasis] = chapterTitles[chapterIndex];
  const nextLabels = [
    "Follow the flowers",
    "Follow the bee",
    "Pause for a spoonful",
    "Bring it to the table",
  ];
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [chapterIndex]);

  return (
    <section
      aria-labelledby="sample-story-heading"
      className="mx-auto max-w-6xl px-4 pt-5 pb-10 sm:px-6 sm:pt-7"
    >
      <StoryChapterNav chapterIndex={chapterIndex} onChapterChange={onChapterChange} />
      <div className="py-6 sm:py-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-honey-800">
          {specimen.archiveCode} · Varietal story · Chapter 0{chapterIndex + 1} / 05
        </p>
        <h1
          ref={headingRef}
          id="sample-story-heading"
          tabIndex={-1}
          className="mt-2 max-w-3xl font-serif text-3xl font-semibold leading-tight text-ink-950 outline-none sm:text-4xl"
        >
          {title} <span className="italic text-honey-800">{emphasis}</span>
        </h1>
      </div>

      {chapterIndex === STORY_STEPS.jar && (
        <StoryJarCover
          specimen={specimen}
          reduceMotion={reduceMotion}
          onContinue={() => onChapterChange(STORY_STEPS.bloom)}
        />
      )}

      {chapterIndex === STORY_STEPS.bloom && (
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-ink-900/15 bg-sage-800 shadow-sm">
              <img
                src={specimen.landscapeImageUrl}
                alt={specimen.landscapeImageAlt}
                className={`h-full w-full object-cover ${
                  !reduceMotion ? "transition-transform duration-700 ease-out" : ""
                }`}
                style={{
                  transform: reduceMotion
                    ? undefined
                    : landscapeFocus === "horizon"
                      ? "scale(1.03) translate3d(-1.5%, -1%, 0)"
                      : "scale(1.08) translate3d(2%, 2%, 0)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-amber-100/15"
              />
              {/* Layered Botanical Foreground Ridges */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polygon
                  points="64,38 90,53 90,83 64,98 38,83 38,53"
                  fill="none"
                  stroke="#FFFDF8"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <path
                  d="M0,435 C200,395 390,460 610,420 C705,402 760,418 800,410 L800,500 L0,500 Z"
                  fill="#232D20"
                  fillOpacity="0.58"
                />
                <path
                  d="M0,462 C260,438 510,482 800,446 L800,500 L0,500 Z"
                  fill="#181511"
                  fillOpacity="0.72"
                />
              </svg>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLandscapeFocus("horizon")}
                  aria-pressed={landscapeFocus === "horizon"}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-xs transition-colors ${
                    landscapeFocus === "horizon"
                      ? "bg-honey-400 text-ink-950"
                      : "bg-ink-950/75 text-cream-50 hover:bg-honey-200 hover:text-ink-950"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>The flower</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLandscapeFocus("margin")}
                  aria-pressed={landscapeFocus === "margin"}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-xs transition-colors ${
                    landscapeFocus === "margin"
                      ? "bg-honey-400 text-ink-950"
                      : "bg-ink-950/75 text-cream-50 hover:bg-honey-200 hover:text-ink-950"
                  }`}
                >
                  <Flower2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Growing region</span>
                </button>
              </div>
            </div>
            <BotanicalPhotoCredit imageUrl={specimen.landscapeImageUrl} />
          </div>
          <div className="rounded-3xl border border-ink-900/12 bg-cream-50/95 p-5 shadow-sm sm:p-6 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-honey-800">
              {specimen.botanicalName}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-ink-950">
              {landscapeFocus === "horizon" ? specimen.floralSource : specimen.originRegion}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-700">
              {landscapeFocus === "horizon" ? specimen.floralDescription : specimen.originStory}
            </p>
            <p className="mt-4 border-l-2 border-honey-600/50 pl-4 text-xs leading-relaxed text-ink-700">
              {specimen.seasonWindow} · Bloom timing varies with location and weather.
            </p>
          </div>
        </div>
      )}

      {chapterIndex === STORY_STEPS.hive && (
        <SampleHiveVignette
          specimen={specimen}
          waypoints={specimen.flightWaypoints ?? []}
          reduceMotion={reduceMotion}
        />
      )}

      {chapterIndex === STORY_STEPS.senses && (
        <HoneySensoryChapter specimen={specimen} reduceMotion={reduceMotion} />
      )}

      {chapterIndex === STORY_STEPS.bite && (
        <HoneyRecipeBook key={specimen.id} specimen={specimen} initialRecipeId={initialRecipeId} />
      )}

      {chapterIndex !== STORY_STEPS.jar && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-cream-300 pt-5">
          <button
            type="button"
            onClick={() => onChapterChange(chapterIndex - 1)}
            className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-ink-700 hover:text-ink-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous chapter
          </button>
          <button
            type="button"
            onClick={() =>
              chapterIndex === STORY_STEPS.bite
                ? onBackToArchive()
                : onChapterChange(chapterIndex + 1)
            }
            className="inline-flex min-h-12 items-center gap-4 rounded-xl bg-ink-900 px-5 py-3 text-xs font-semibold text-cream-50 hover:bg-honey-800"
          >
            {chapterIndex === STORY_STEPS.bite ? "Back to the library" : nextLabels[chapterIndex]}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
      <HoneyOriginNotes specimen={specimen} />
    </section>
  );
}
