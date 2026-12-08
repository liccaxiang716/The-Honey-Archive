import React, { useState } from "react";
import { ArrowRight, Utensils, X } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { getHoneyRecipes } from "../data/honeyRecipes";
import { HoneyJarIllustration } from "./HoneyJarIllustration";

interface PairingFinderModalProps {
  isOpen: boolean;
  specimens: HoneySpecimen[];
  reduceMotion: boolean;
  onClose: () => void;
  onSelectJarForPairing: (specimen: HoneySpecimen, recipeId?: string) => void;
}

interface CravingPrompt {
  id: string;
  label: string;
  sublabel: string;
  specimenId: string;
  recipeId?: string;
  whyMatch: string;
}

const CRAVING_PROMPTS: CravingPrompt[] = [
  {
    id: "craving-bread-dairy",
    recipeId: "clover-fruit-toast",
    label: "Warm Sourdough & Fresh Ricotta",
    sublabel: "Mild, creamy & crisp",
    specimenId: "white-clover-01",
    whyMatch:
      "Try mild white clover honey with ricotta and toast, and notice how each bite changes.",
  },
  {
    id: "craving-aged-cheese",
    recipeId: "orange-fruit-crostini",
    label: "Aged Sheep’s Milk Cheese & Nuts",
    sublabel: "Crystalline & savory",
    specimenId: "orange-blossom-02",
    whyMatch:
      "Try orange blossom honey’s floral, citrus-like character alongside cheese, figs and walnuts.",
  },
  {
    id: "craving-hearty-rye",
    recipeId: "buckwheat-rye-toast",
    label: "Dark Rye, Blue Cheese or Roasted Roots",
    sublabel: "Deep, earthy & bold",
    specimenId: "buckwheat-03",
    whyMatch: "Try bold, malty buckwheat honey in a small amount with dark rye or a strong cheese.",
  },
  {
    id: "craving-herbal-tea",
    recipeId: "clover-honey-tea",
    label: "Steeped Herbal Tisane or Orchard Pear",
    sublabel: "Light & aromatic",
    specimenId: "white-clover-01",
    whyMatch:
      "Start with a small spoonful of mild clover honey in your infusion or over fresh fruit.",
  },
  {
    id: "craving-coffee-yogurt",
    label: "Coffee, Yogurt or Warm Toast",
    sublabel: "Warm, creamy & comforting",
    specimenId: "saw-palmetto-04",
    whyMatch:
      "Try saw palmetto’s caramel-like and malty notes alongside plain yogurt, toast or a little coffee.",
  },
  {
    id: "craving-seasonal-fruit",
    label: "Seasonal Fruit & Plain Yogurt",
    sublabel: "Fresh, gentle & changing",
    specimenId: "florida-wildflower-05",
    whyMatch:
      "Taste the seasonal wildflower honey on its own, then add a drizzle to fruit and yogurt to explore this harvest’s balance.",
  },
];

export const PairingFinderModal: React.FC<PairingFinderModalProps> = ({
  isOpen,
  specimens,
  reduceMotion,
  onClose,
  onSelectJarForPairing,
}) => {
  const availableCravings = CRAVING_PROMPTS.filter((prompt) =>
    specimens.some((specimen) => specimen.id === prompt.specimenId),
  );
  const [selectedCravingId, setSelectedCravingId] = useState<string>(
    availableCravings[0]?.id ?? "",
  );

  if (!isOpen || availableCravings.length === 0) return null;

  const activeCraving =
    availableCravings.find((c) => c.id === selectedCravingId) ?? availableCravings[0];
  const matchedJar = specimens.find((s) => s.id === activeCraving.specimenId) ?? specimens[0];
  const recommendedRecipe = getHoneyRecipes(matchedJar.id)?.recipes.find(
    (recipe) => recipe.id === activeCraving.recipeId,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pairing-finder-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C1C0D]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DFCEAA] bg-[#FBF6EA] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8D5218]">
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              <span>From Jar to Table · Tasting Suggestions</span>
            </span>
            <h2
              id="pairing-finder-title"
              className="mt-1 font-serif text-3xl font-semibold text-[#2C1C0D]"
            >
              Find a Honey Pairing
            </h2>
            <p className="mt-0.5 text-xs text-[#695339]">
              Choose what sounds good, then open a recipe with ingredients, steps and swaps.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pairing finder"
            className="rounded-full border border-[#D8C8A8] bg-[#FFFDF8] p-2 text-[#553819] hover:bg-[#EFE4CA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Craving Options */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {availableCravings.map((item) => {
            const active = item.id === activeCraving.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCravingId(item.id)}
                aria-pressed={active}
                className={`rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-[#8D5218] bg-[#E8D29B]/65 text-[#2C1C0D] shadow-2xs"
                    : "border-[#DED0B3] bg-[#FFFDF8] text-[#553819] hover:bg-[#F3E9D2]"
                }`}
              >
                <span className="block text-xs font-semibold">{item.label}</span>
                <span className="mt-0.5 block text-[11px] text-[#7D6849]">{item.sublabel}</span>
              </button>
            );
          })}
        </div>

        {/* Matched Jar Recommendation Card */}
        <div className="mt-5 flex flex-col items-center gap-4 rounded-2xl border border-[#DFCEAA] bg-[#FFFDF8] p-4 sm:flex-row sm:p-5">
          <div className="shrink-0">
            <HoneyJarIllustration
              archiveCode={matchedJar.archiveCode}
              monogram={matchedJar.monogram}
              referenceSubline={matchedJar.referenceSubline}
              shape={matchedJar.jarShape}
              colorHex={matchedJar.colorHex}
              colorSecondaryHex={matchedJar.colorSecondaryHex}
              colorShadowHex={matchedJar.colorShadowHex}
              size="sm"
              reduceMotion={reduceMotion}
              showLidBee={matchedJar.storyType === "complete"}
            />
          </div>

          <div className="flex-1 text-center sm:text-left">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8D5218]">
              Suggested Match · {matchedJar.archiveCode}
            </span>
            <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#2C1C0D]">
              {matchedJar.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#553819]">{activeCraving.whyMatch}</p>
            {recommendedRecipe && (
              <p className="mt-2 text-xs leading-relaxed text-[#695339]">
                <span className="font-semibold text-[#553819]">
                  Recipe: {recommendedRecipe.title}
                </span>
                {" · "}About {recommendedRecipe.timeMinutes} min
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectJarForPairing(matchedJar, activeCraving.recipeId);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#553819] px-4 py-2 text-xs font-semibold text-[#FFFDF8] transition-colors hover:bg-[#3B2610]"
              >
                <span>Open recipe options</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
