import { useEffect, useId, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, EyeOff, Sparkles, X } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { STORY_STEPS } from "../data/storyChapters";
import { AtmosphereBackdrop } from "./AtmosphereBackdrop";

interface HoneyStoryDialogProps {
  specimen: HoneySpecimen;
  chapterIndex: number;
  reduceMotion: boolean;
  returnLabel: string;
  returnFocusTarget?: HTMLElement | null;
  onClose: () => void;
  onChapterChange: (index: number) => void;
  onToggleReduceMotion: () => void;
  children: ReactNode;
}

export function HoneyStoryDialog({
  specimen,
  chapterIndex,
  reduceMotion,
  returnLabel,
  returnFocusTarget,
  onClose,
  onChapterChange,
  onToggleReduceMotion,
  children,
}: HoneyStoryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener =
      returnFocusTarget ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    // Chapter changes scroll the story window, never the library behind it.
    scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [specimen.id, chapterIndex]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      className="honey-story-dialog fixed inset-0 m-auto h-dvh max-h-dvh w-screen max-w-none overflow-hidden border-0 bg-cream-100 p-0 text-ink-950 shadow-2xl sm:h-[calc(100dvh-3rem)] sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100vw-3rem)] sm:max-w-[1240px] sm:rounded-3xl sm:border sm:border-cream-300"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          onClose();
      }}
    >
      <h2 id={titleId} className="sr-only">
        {specimen.name} story
      </h2>
      <AtmosphereBackdrop reduceMotion={reduceMotion} variant="story" contained />
      <div
        ref={scrollRef}
        data-story-scroll
        className="relative z-10 h-full overflow-y-auto overscroll-contain"
      >
        <header className="sticky top-0 z-40 h-16 border-b border-cream-300 bg-cream-100/95 backdrop-blur-md">
          <nav
            aria-label="Story navigation"
            className="flex h-full items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6"
          >
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-ink-900 hover:text-honey-800 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">{returnLabel}</span>
              <span className="sm:hidden">Back</span>
            </button>
            <span className="hidden font-serif text-2xl text-ink-950 lg:block">
              From Bloom to Bite
            </span>
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={onToggleReduceMotion}
                aria-label={reduceMotion ? "Enable motion" : "Reduce motion"}
                aria-pressed={reduceMotion}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-ink-700 hover:bg-cream-200"
              >
                {reduceMotion ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {chapterIndex !== STORY_STEPS.bite && (
                <button
                  type="button"
                  onClick={() => onChapterChange(STORY_STEPS.bite)}
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-xs font-medium text-ink-900 hover:text-honey-800 sm:text-sm"
                >
                  Skip to a bite <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close story"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-300 bg-cream-50 text-ink-900 hover:bg-cream-200"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </header>
        {children}
      </div>
    </dialog>
  );
}
