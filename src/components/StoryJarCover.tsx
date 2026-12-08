import { BotanicalPhotoCredit } from "./HoneyOriginNotes";
import { ArrowRight } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { HoneyJarIllustration } from "./HoneyJarIllustration";

interface StoryJarCoverProps {
  specimen: HoneySpecimen;
  reduceMotion: boolean;
  onContinue: () => void;
}

export function StoryJarCover({ specimen, reduceMotion, onContinue }: StoryJarCoverProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-ink-900/12 bg-cream-50/95 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-ink-900/10 bg-gradient-to-b from-cream-100/90 to-cream-200/65 p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
          <div className="flex w-full flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-widest text-ink-700">
              {specimen.archiveCode}
            </span>
            <span className="rounded-full border border-ink-900/15 bg-cream-50 px-2.5 py-1 text-[10px] text-ink-700">
              {specimen.seasonWindow}
            </span>
          </div>
          <div className="flex flex-col items-center py-2">
            <HoneyJarIllustration
              archiveCode={specimen.archiveCode}
              monogram={specimen.monogram}
              referenceSubline={specimen.referenceSubline}
              shape={specimen.jarShape}
              colorHex={specimen.colorHex}
              colorSecondaryHex={specimen.colorSecondaryHex}
              colorShadowHex={specimen.colorShadowHex}
              size="md"
              reduceMotion={reduceMotion}
              showLidBee={specimen.storyType === "complete"}
            />
            <div className="mt-1 h-1.5 w-28 rounded-full bg-gradient-to-r from-transparent via-ink-900/20 to-transparent" />
          </div>
          <div className="w-full rounded-2xl border border-ink-900/10 bg-cream-50/90 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-700">
              <span>Typical color</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink-950">
                <span
                  className="h-2.5 w-2.5 rounded-full border border-ink-900/25"
                  style={{ backgroundColor: specimen.colorHex }}
                  aria-hidden="true"
                />
                {specimen.colorName}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-ink-700">
              <span>Texture guide</span>
              <span className="inline-flex items-center gap-2 font-medium text-ink-900">
                <span>{specimen.viscosityLabel}</span>
              </span>
            </div>
            <div className="mt-3">
              <div
                className="relative h-2.5 w-full rounded-full shadow-inner"
                style={{
                  background:
                    "linear-gradient(90deg, #FBF0C9 0%, #E5AF3E 36%, #C4711B 68%, #4A1F08 100%)",
                }}
              >
                <span
                  style={{
                    left: `${Math.min(94, Math.max(6, (specimen.colorPosition / 100) * 100))}%`,
                  }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-ink-950 bg-cream-50 shadow-2xs"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-700">
              {specimen.profileLabel}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight text-ink-950 sm:text-4xl">
              {specimen.name}
            </h2>
            <p className="mt-2 text-xs text-ink-700">{specimen.subtitle}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {specimen.teaserTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-cream-200/70 px-2.5 py-1 text-[11px] font-medium text-ink-900"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Dual Visual Preview: Surrounding Landscape + Tactile Honey Texture */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-2xl border border-ink-900/12 bg-sage-800">
                <img
                  src={specimen.landscapeImageUrl}
                  alt={specimen.landscapeImageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/25 to-transparent px-3.5 pt-6 pb-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cream-50">
                    Flower · {specimen.floralSource}
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-ink-900/12 bg-ink-950">
                <img
                  src={specimen.honeyMacroUrl}
                  alt={specimen.honeyMacroAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/25 to-transparent px-3.5 pt-6 pb-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-honey-200">
                    Texture · {specimen.viscosityLabel}
                  </p>
                </div>
              </div>
            </div>

            <BotanicalPhotoCredit imageUrl={specimen.landscapeImageUrl} />
            <p className="mt-3 text-xs leading-relaxed text-ink-700">{specimen.habitatSummary}</p>
            <p className="mt-2 text-xs text-sage-800">
              <span className="font-semibold">Growing region:</span> {specimen.originRegion}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink-900/10 pt-4">
            <p className="max-w-56 text-[11px] leading-relaxed text-ink-700">
              A real honey variety, with a floral story you can explore.
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-11 items-center gap-3 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-honey-800"
            >
              Follow the flowers <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
