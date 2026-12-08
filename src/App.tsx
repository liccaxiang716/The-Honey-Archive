import { useEffect, useRef, useState } from "react";
import { ArchiveHeader, type ActiveView } from "./components/ArchiveHeader";
import { ArchiveScene } from "./components/ArchiveScene";
import { AtmosphereBackdrop } from "./components/AtmosphereBackdrop";
import { CompareView } from "./components/CompareView";
import { CompleteStoryView } from "./components/CompleteStoryView";
import { HoneyStoryDialog } from "./components/HoneyStoryDialog";
import { PairingFinderModal } from "./components/PairingFinderModal";
import { SampleStoryView } from "./components/SampleStoryView";
import type { HoneySpecimen } from "./data/honeySpecimens";
import { ACTIVE_COLLECTION, HONEY_SPECIMENS } from "./data/honeyCollections";
import { STORY_STEPS } from "./data/storyChapters";

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("archive");
  const [selectedSpecimenId, setSelectedSpecimenId] = useState<string>(HONEY_SPECIMENS[0].id);
  const [storyChapterIndex, setStoryChapterIndex] = useState<number>(0);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | undefined>();
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const storyOpenerRef = useRef<HTMLElement | null>(null);
  const [isPairingFinderOpen, setIsPairingFinderOpen] = useState<boolean>(false);
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const [reduceMotion, setReduceMotion] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [userToggledMotion, setUserToggledMotion] = useState<boolean>(false);

  useEffect(() => {
    document.title = "The Honey Archive: From Bloom to Bite";
  }, []);

  // Sync with OS prefers-reduced-motion unless manually overridden in header
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia || userToggledMotion) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [userToggledMotion]);

  // Allow Escape key to return to the Honeycomb Archive shelf
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isPairingFinderOpen) {
        setIsPairingFinderOpen(false);
        return;
      }
      // The native story dialog handles Escape without changing its background page.
      if (isStoryOpen) return;
      if (event.key === "Escape" && activeView !== "archive") {
        setActiveView("archive");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeView, isPairingFinderOpen, isStoryOpen]);

  const openStory = (specimen: HoneySpecimen, chapterIndex: number, recipeId?: string) => {
    if (!isStoryOpen) {
      storyOpenerRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setSelectedSpecimenId(specimen.id);
    setSelectedRecipeId(recipeId);
    setStoryChapterIndex(chapterIndex);
    setExploredIds((prev) => (prev.includes(specimen.id) ? prev : [...prev, specimen.id]));
    setIsStoryOpen(true);
  };

  const handleSelectSpecimen = (specimen: HoneySpecimen) => {
    openStory(specimen, STORY_STEPS.jar);
  };

  const handleNavigateStory = (chapterIdx = 0) => {
    const storySpecimen =
      HONEY_SPECIMENS.find((s) => s.storyType === "complete") ?? HONEY_SPECIMENS[0];
    openStory(storySpecimen, chapterIdx);
  };

  const handleSelectJarForPairing = (specimen: HoneySpecimen, recipeId?: string) => {
    openStory(specimen, STORY_STEPS.bite, recipeId);
  };

  const handleNavigateArchive = () => {
    setIsStoryOpen(false);
    setActiveView("archive");
    if (activeView !== "archive")
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const handleNavigateCompare = () => {
    setIsStoryOpen(false);
    setActiveView("compare");
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const handleToggleReduceMotion = () => {
    setUserToggledMotion(true);
    setReduceMotion((prev) => !prev);
  };

  const visibleExploredIds = exploredIds.filter((id) =>
    HONEY_SPECIMENS.some((specimen) => specimen.id === id),
  );

  const selectedSpecimen =
    HONEY_SPECIMENS.find((item) => item.id === selectedSpecimenId) ?? HONEY_SPECIMENS[0];

  return (
    <div className="relative min-h-screen flex flex-col bg-cream-100 text-ink-950">
      <AtmosphereBackdrop
        reduceMotion={reduceMotion}
        variant={activeView === "archive" ? "archive" : "story"}
      />

      <ArchiveHeader
        collectionSize={HONEY_SPECIMENS.length}
        activeView={activeView}
        exploredIds={visibleExploredIds}
        reduceMotion={reduceMotion}
        onToggleReduceMotion={handleToggleReduceMotion}
        onNavigateArchive={handleNavigateArchive}
        onNavigateStory={handleNavigateStory}
        onNavigateCompare={handleNavigateCompare}
        onOpenPairingFinder={() => setIsPairingFinderOpen(true)}
      />

      <main hidden={isStoryOpen || isPairingFinderOpen} className="relative z-10 flex-1">
        {activeView === "archive" && (
          <ArchiveScene
            collection={ACTIVE_COLLECTION}
            specimens={HONEY_SPECIMENS}
            exploredIds={visibleExploredIds}
            reduceMotion={reduceMotion}
            onSelectSpecimen={handleSelectSpecimen}
            onOpenCompare={handleNavigateCompare}
            onNavigateStory={handleNavigateStory}
          />
        )}

        {activeView === "compare" && (
          <CompareView
            specimens={HONEY_SPECIMENS}
            exploredIds={visibleExploredIds}
            reduceMotion={reduceMotion}
            onBackToArchive={handleNavigateArchive}
            onSelectSpecimen={handleSelectSpecimen}
          />
        )}
      </main>

      {isStoryOpen && (
        <HoneyStoryDialog
          specimen={selectedSpecimen}
          chapterIndex={storyChapterIndex}
          reduceMotion={reduceMotion}
          returnLabel={
            activeView === "archive"
              ? "Back to the library"
              : HONEY_SPECIMENS.length === 1
                ? "Back to tasting notes"
                : "Back to comparison"
          }
          returnFocusTarget={storyOpenerRef.current}
          onClose={() => setIsStoryOpen(false)}
          onChapterChange={setStoryChapterIndex}
          onToggleReduceMotion={handleToggleReduceMotion}
        >
          {selectedSpecimen.storyType === "complete" ? (
            <CompleteStoryView
              key={selectedSpecimen.id}
              specimen={selectedSpecimen}
              initialRecipeId={selectedRecipeId}
              chapterIndex={storyChapterIndex}
              onChapterChange={setStoryChapterIndex}
              reduceMotion={reduceMotion}
              onBackToArchive={handleNavigateArchive}
            />
          ) : (
            <SampleStoryView
              key={selectedSpecimen.id}
              specimen={selectedSpecimen}
              initialRecipeId={selectedRecipeId}
              chapterIndex={storyChapterIndex}
              onChapterChange={setStoryChapterIndex}
              reduceMotion={reduceMotion}
              onBackToArchive={handleNavigateArchive}
            />
          )}
        </HoneyStoryDialog>
      )}

      <PairingFinderModal
        isOpen={isPairingFinderOpen}
        specimens={HONEY_SPECIMENS}
        reduceMotion={reduceMotion}
        onClose={() => setIsPairingFinderOpen(false)}
        onSelectJarForPairing={handleSelectJarForPairing}
      />

      <footer className="relative z-10 border-t border-ink-900/10 bg-cream-50/75 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-ink-600 sm:flex-row sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="font-serif text-sm font-semibold text-ink-900">
              The Honey Archive: From Bloom to Bite
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[10px] uppercase tracking-wider">
              Real flowers · Real honey varieties
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {HONEY_SPECIMENS.map((jar) => (
              <button
                key={jar.id}
                type="button"
                onClick={() => handleSelectSpecimen(jar)}
                className="font-mono text-[11px] uppercase tracking-wider text-ink-700 underline-offset-4 hover:text-honey-800 hover:underline"
              >
                {jar.archiveCode}
              </button>
            ))}
            <span aria-hidden="true" className="text-ink-500/40">
              |
            </span>
            <button
              type="button"
              onClick={handleNavigateCompare}
              className="font-medium text-ink-800 underline-offset-4 hover:text-honey-800 hover:underline"
            >
              {HONEY_SPECIMENS.length > 1 ? "Compare the collection" : "Tasting notes"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
