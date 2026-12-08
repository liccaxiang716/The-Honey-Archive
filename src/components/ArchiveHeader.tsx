import React from "react";
import { ArrowRight, EyeOff, Scale, Sparkles } from "lucide-react";
import { STORY_STEPS } from "../data/storyChapters";

export type ActiveView = "archive" | "compare";

interface ArchiveHeaderProps {
  collectionSize: number;
  activeView: ActiveView;
  exploredIds: string[];
  reduceMotion: boolean;
  onToggleReduceMotion: () => void;
  onNavigateArchive: () => void;
  onNavigateStory: (chapterIndex?: number) => void;
  onNavigateCompare: () => void;
  onOpenPairingFinder: () => void;
}

export const ArchiveHeader: React.FC<ArchiveHeaderProps> = ({
  collectionSize,
  activeView,
  exploredIds,
  reduceMotion,
  onToggleReduceMotion,
  onNavigateArchive,
  onNavigateStory,
  onNavigateCompare,
  onOpenPairingFinder,
}) => {
  const isLibraryActive = activeView === "archive";
  const isCompareActive = activeView === "compare";

  const motionControl = (
    <button
      type="button"
      onClick={onToggleReduceMotion}
      aria-label={reduceMotion ? "Enable motion" : "Reduce motion"}
      aria-pressed={reduceMotion}
      title={
        reduceMotion
          ? "Motion is reduced. Click to re-enable gentle animations."
          : "Reduce motion and skip animated transitions"
      }
      className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
        reduceMotion
          ? "border-sage-600/45 bg-sage-100 text-sage-800"
          : "border-[#D8C8A8] bg-[#FFFDF8] text-[#695339] hover:bg-[#EFE4CA]"
      }`}
    >
      {reduceMotion ? (
        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Sparkles className="h-3.5 w-3.5 text-honey-800" aria-hidden="true" />
      )}
      <span className="hidden lg:inline">{reduceMotion ? "Reduced" : "Motion"}</span>
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4D8BE] bg-[#FBF6EA]/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Brand Medallion + Title */}
        <button
          type="button"
          onClick={onNavigateArchive}
          className="group flex items-center gap-3 text-left transition-opacity hover:opacity-90"
          aria-label="Return to The Honey Archive library"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#BC9B57] bg-[#EAD090] text-[#3A2512] shadow-2xs">
            <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
              <circle
                cx="16"
                cy="16"
                r="13.5"
                fill="none"
                stroke="#9C7A38"
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
              <g transform="translate(16,16) rotate(-32)">
                <ellipse
                  cx="-4.5"
                  cy="-3.5"
                  rx="5.2"
                  ry="3"
                  transform="rotate(-24 -4.5 -3.5)"
                  fill="#FFFDF8"
                  fillOpacity="0.75"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="4.5"
                  cy="-3.5"
                  rx="5.2"
                  ry="3"
                  transform="rotate(24 4.5 -3.5)"
                  fill="#FFFDF8"
                  fillOpacity="0.75"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="0"
                  cy="1"
                  rx="3.8"
                  ry="6.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <line x1="-3.3" y1="0" x2="3.3" y2="0" stroke="currentColor" strokeWidth="1.2" />
                <line x1="-3" y1="2.8" x2="3" y2="2.8" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="0" cy="-6" r="1.8" fill="currentColor" />
              </g>
            </svg>
          </span>

          <div>
            <span className="block font-serif text-xl sm:text-[1.35rem] font-medium leading-none tracking-tight text-[#2C1C0D]">
              From Bloom to Bite
            </span>
            <span className="mt-1 block font-sans text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#7D6849]">
              The Honey Archive · Little Library
            </span>
          </div>
        </button>

        {/* Editorial Navigation Links + Motion Toggle + Find a Pairing CTA */}
        <nav aria-label="Archive navigation" className="flex flex-wrap items-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={onNavigateArchive}
            aria-current={isLibraryActive ? "page" : undefined}
            className={`relative py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              isLibraryActive ? "text-[#2C1C0D]" : "text-[#695339] hover:text-[#2C1C0D]"
            }`}
          >
            <span>Honey library</span>
            {isLibraryActive && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#553819]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigateStory(STORY_STEPS.senses)}
            className="hidden md:inline-block relative py-1.5 text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            <span>Taste along</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateStory(0)}
            className="relative py-1.5 text-xs sm:text-sm font-medium text-ink-700 hover:text-ink-950"
          >
            <span>The story</span>
          </button>

          <button
            type="button"
            onClick={onNavigateCompare}
            aria-current={isCompareActive ? "page" : undefined}
            className={`relative inline-flex items-center gap-1.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
              isCompareActive ? "text-[#2C1C0D]" : "text-[#695339] hover:text-[#2C1C0D]"
            }`}
          >
            <Scale className="h-3.5 w-3.5 text-[#7D6849]" aria-hidden="true" />
            <span>{collectionSize === 1 ? "Tasting notes" : "Compare"}</span>
            <span className="rounded-full bg-[#E8D29B] px-1.5 py-0.2 font-mono text-[10px] text-[#3A2512]">
              {exploredIds.length}/{collectionSize}
            </span>
            {isCompareActive && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#553819]" />
            )}
          </button>

          {motionControl}

          <button
            type="button"
            onClick={onOpenPairingFinder}
            className="inline-flex items-center gap-2 rounded-xl bg-[#553819] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#FFFDF8] shadow-xs transition-colors hover:bg-[#3D2710]"
          >
            <span>Find a pairing</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  );
};
