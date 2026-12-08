import { Check } from "lucide-react";
import { STORY_CHAPTERS } from "../data/storyChapters";

interface StoryChapterNavProps {
  chapterIndex: number;
  onChapterChange: (index: number) => void;
}

export function StoryChapterNav({ chapterIndex, onChapterChange }: StoryChapterNavProps) {
  return (
    <div className="sticky top-16 z-30 rounded-2xl border border-ink-900/12 bg-cream-50/95 p-2 shadow-xs backdrop-blur-md">
      <nav aria-label="Story chapters" className="grid grid-cols-5 gap-1 sm:gap-2">
        {STORY_CHAPTERS.map((chapter, index) => (
          <button
            key={chapter.label}
            type="button"
            onClick={() => onChapterChange(index)}
            aria-current={chapterIndex === index ? "step" : undefined}
            className={`flex min-h-16 flex-col items-center justify-center gap-2 rounded-xl border px-1 py-2 text-center sm:flex-row sm:justify-start sm:gap-2 sm:px-3 sm:text-left ${
              chapterIndex === index
                ? "border-honey-600 bg-ink-900 font-semibold text-cream-50 shadow-xs"
                : "border-ink-900/10 bg-cream-100/80 text-ink-700 hover:bg-honey-200/25"
            }`}
          >
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] ${
                chapterIndex === index
                  ? "border-honey-400 bg-honey-400 text-ink-950"
                  : "border-honey-600/35 bg-cream-50 text-ink-700"
              }`}
            >
              {chapterIndex > index ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                `0${index + 1}`
              )}
            </span>
            <span className="text-[10px] leading-snug sm:text-xs">{chapter.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-2 h-0.5 overflow-hidden rounded-full bg-cream-300" aria-hidden="true">
        <div
          className="h-full bg-honey-800"
          style={{ width: `${((chapterIndex + 1) / STORY_CHAPTERS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
