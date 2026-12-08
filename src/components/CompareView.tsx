import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass, FileText } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { PfundColorGuide } from "./PfundColorGuide";
import { HoneyJarIllustration } from "./HoneyJarIllustration";

interface CompareViewProps {
  specimens: HoneySpecimen[];
  exploredIds: string[];
  reduceMotion: boolean;
  onBackToArchive: () => void;
  onSelectSpecimen: (specimen: HoneySpecimen) => void;
}

type CompareFocus = "all" | "color" | "landscape" | "sensory" | "pairing";

export const CompareView: React.FC<CompareViewProps> = ({
  specimens,
  exploredIds,
  reduceMotion,
  onBackToArchive,
  onSelectSpecimen,
}) => {
  const [focusLens, setFocusLens] = useState<CompareFocus>("all");

  // Sort from lightest (ARC-01) to darkest (ARC-03) by the illustrated color descriptions
  const sortedByColor = [...specimens].sort((a, b) => a.colorPosition - b.colorPosition);

  return (
    <section
      aria-labelledby="compare-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-16 sm:px-6 sm:pt-7"
    >
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToArchive}
          className="inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-cream-50/90 px-3.5 py-1.5 text-xs font-semibold text-ink-900 shadow-2xs transition-colors hover:bg-ink-900 hover:text-cream-50"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Honeycomb Shelf</span>
        </button>

        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-600">
          {specimens.length === 1
            ? "Regional variety guide · Tasting notes"
            : "Side-by-Side Comparison · Floral Varieties"}
        </span>
      </div>

      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1
            id="compare-heading"
            className="font-serif text-3xl font-semibold text-ink-950 sm:text-4xl"
          >
            {specimens.length === 1 ? "The honey at a glance" : "Compare the Floral Varieties"}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-ink-700">
            Explore color, aroma, flavor, mouthfeel and finish. Open a story for its floral sources
            and published regional references.
          </p>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-sage-800">
            The names highlight characteristic nectar sources. Other flowers can contribute to the
            same honey.
          </p>
        </div>

        {/* Scannable Focus Filter Pills */}
        <div
          role="group"
          aria-label="Filter comparison rows"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            [
              { id: "all", label: "All Traits" },
              { id: "color", label: "Color & Body" },
              { id: "landscape", label: "Habitat" },
              { id: "sensory", label: "Five sensory dimensions" },
              { id: "pairing", label: "Pairings" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFocusLens(item.id)}
              aria-pressed={focusLens === item.id}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                focusLens === item.id
                  ? "bg-ink-900 text-cream-50"
                  : "border border-ink-900/15 bg-cream-50/85 text-ink-700 hover:bg-cream-200/70"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <PfundColorGuide />
      </div>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="Open an illustrated honey profile">
        {sortedByColor.map((jar) => (
          <button
            key={jar.id}
            type="button"
            onClick={() => onSelectSpecimen(jar)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink-900/15 bg-cream-50 px-3 py-2 text-xs font-medium text-ink-900 hover:bg-cream-200"
          >
            <span
              className="h-3 w-3 rounded-full border border-ink-900/25"
              style={{ backgroundColor: jar.colorHex }}
              aria-hidden="true"
            />
            {jar.archiveCode} · {jar.name}
          </button>
        ))}
      </div>

      {/* 3-Column Specimen Comparison Cards */}
      <div
        className={`mt-6 grid grid-cols-1 gap-5 ${specimens.length === 1 ? "mx-auto max-w-3xl" : "md:grid-cols-2 xl:grid-cols-3"}`}
      >
        {sortedByColor.map((jar) => {
          const isComplete = jar.storyType === "complete";
          const isVisited = exploredIds.includes(jar.id);

          return (
            <article
              key={jar.id}
              className={`flex flex-col justify-between rounded-3xl border p-5 shadow-xs ${
                isComplete
                  ? "border-honey-600/45 bg-cream-50/98"
                  : "border-ink-900/12 bg-cream-50/90"
              }`}
            >
              <div>
                {/* Jar Header */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isComplete ? "bg-honey-400/30 text-ink-950" : "bg-sage-100 text-sage-800"
                    }`}
                  >
                    {isComplete ? (
                      <>
                        <Compass className="h-3 w-3 text-honey-800" aria-hidden="true" />
                        <span>Complete Story</span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-3 w-3 text-sage-700" aria-hidden="true" />
                        <span>Varietal Profile</span>
                      </>
                    )}
                  </span>

                  <span className="font-mono text-[11px] text-ink-500">
                    {jar.archiveCode} {isVisited ? "· Visited" : ""}
                  </span>
                </div>

                {/* Compact Jar Illustration + Title */}
                <div className="mt-4 flex items-center gap-4 border-b border-ink-900/10 pb-4">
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
                      showLidBee={isComplete}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                      Floral Variety
                    </p>
                    <h2 className="mt-0.5 font-serif text-2xl font-semibold leading-tight text-ink-950">
                      {jar.name}
                    </h2>
                    <p className="mt-1 text-xs italic text-sage-800">{jar.botanicalName}</p>
                    <p className="mt-1 text-xs text-ink-600">{jar.originRegion}</p>
                  </div>
                </div>

                {/* Trait Sections Filtered by Focus Lens */}
                <div className="mt-4 space-y-4">
                  {focusLens === "color" && (
                    <div className="rounded-2xl bg-cream-100/80 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                          Color & Viscosity
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-ink-900">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-ink-900/25"
                            style={{ backgroundColor: jar.colorHex }}
                          />
                          {jar.colorName}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-xs text-ink-700">
                        <span>{jar.viscosityLabel}</span>
                      </div>
                    </div>
                  )}

                  {(focusLens === "all" || focusLens === "landscape") && (
                    <div className="rounded-2xl bg-cream-100/80 p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                        Foraging Landscape
                      </span>
                      <div className="mt-2 flex items-center gap-3">
                        <img
                          src={jar.landscapeImageUrl}
                          alt={jar.landscapeImageAlt}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover border border-ink-900/10"
                        />
                        <p className="text-xs leading-snug text-ink-800">{jar.habitatSummary}</p>
                      </div>
                    </div>
                  )}

                  {(focusLens === "all" || focusLens === "sensory") && (
                    <dl
                      className="space-y-3 rounded-2xl bg-cream-100/80 p-3.5"
                      aria-label={jar.name + " sensory summary"}
                    >
                      {jar.sensoryFacets.map((facet) => (
                        <div key={facet.id}>
                          <dt className="font-mono text-[10px] uppercase tracking-wider text-honey-800">
                            {facet.label}
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-ink-900">
                            {facet.headline}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {(focusLens === "all" || focusLens === "pairing") && (
                    <div className="rounded-2xl bg-cream-100/80 p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
                        Suggested Pairing
                      </span>
                      <div className="mt-2 flex items-center gap-3">
                        <img
                          src={jar.pairingImageUrl}
                          alt={jar.pairingImageAlt}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover border border-ink-900/10"
                        />
                        <div>
                          <p className="text-xs font-semibold text-ink-950">
                            {jar.pairingHeadline}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-ink-700 line-clamp-2">
                            {jar.pairingSummary}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Entry Action Button */}
              <button
                type="button"
                onClick={() => onSelectSpecimen(jar)}
                className={`mt-5 inline-flex w-full items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold transition-colors ${
                  isComplete
                    ? "bg-ink-900 text-cream-50 hover:bg-honey-800"
                    : "border border-ink-900/20 bg-cream-100 text-ink-900 hover:bg-ink-900 hover:text-cream-50"
                }`}
              >
                <span>{isComplete ? "Experience 5-Chapter Story" : "Open Varietal Profile"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
