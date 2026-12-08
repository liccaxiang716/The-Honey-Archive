import type { HoneySpecimen, SensoryFacet } from "./honeySpecimens";

export type FlavorMotif =
  | "flower"
  | "vanilla"
  | "butter"
  | "honey"
  | "citrus"
  | "malt"
  | "molasses"
  | "fruit";

export interface FlavorImpression {
  motif: FlavorMotif;
  label: string;
}

const SHORT_NOTES: Record<string, Record<SensoryFacet["id"], string>> = {
  "white-clover-01": {
    sight:
      "Pale gold when liquid, softly ivory when creamed. Hold it to daylight and notice how it glows.",
    aroma: "Come close: a gentle floral scent opens as the cup warms in your hand.",
    palate:
      "Let it melt: gentle sweetness and a floral thread, with vanilla-like and buttery impressions in the creamed producer example.",
    texture:
      "A liquid spoonful slips; fine-creamed honey softens slowly. Notice its coating and any small crystals.",
    finish: "A light floral memory may remain after the sweetness. Pause before the next bite.",
  },
  "orange-blossom-02": {
    sight:
      "Turn the spoon toward daylight: gold at a thin edge, warmer amber where the honey gathers.",
    aroma:
      "Lift the cup for a blossom-like perfume. A small breath brings its floral, citrus impression closer.",
    palate:
      "Sweetness opens the spoonful; breathe out gently and follow the blossom perfume into a soft citrus impression.",
    texture:
      "Smooth and pourable in the liquid reference. Notice the slip, the coating and any crystals in your own spoonful.",
    finish:
      "A broader variety reference describes a subtle citrus ending. Notice what remains as the first sweetness fades.",
  },
  "buckwheat-03": {
    sight:
      "A dark center, amber at the edge. The pale buckwheat flower leaves a surprisingly deep-colored honey.",
    aroma:
      "An earthy, assertive greeting. Smell, pause, and return for the smaller impressions around it.",
    palate:
      "Malt and molasses lead the notes; a separate producer example adds plum, cherry and a hint of tobacco.",
    texture:
      "Notice the coating first, then the grain. Liquid and crystallized honey can feel quite different.",
    finish:
      "Published panel notes describe lingering molasses and brown-sugar impressions. Follow the last flavor before a sip of water.",
  },
};

const FLAVOR_IMPRESSIONS: Record<string, FlavorImpression[]> = {
  "white-clover-01": [
    { motif: "flower", label: "Soft floral" },
    { motif: "vanilla", label: "Vanilla-like" },
    { motif: "butter", label: "Buttery" },
  ],
  "orange-blossom-02": [
    { motif: "honey", label: "Sweet" },
    { motif: "flower", label: "Blossom" },
    { motif: "citrus", label: "Citrus-like" },
  ],
  "buckwheat-03": [
    { motif: "malt", label: "Malty" },
    { motif: "molasses", label: "Molasses-like" },
    { motif: "fruit", label: "Plum / cherry" },
  ],
};

export function getSenseNote(specimen: HoneySpecimen, facet: SensoryFacet): string {
  return SHORT_NOTES[specimen.id]?.[facet.id] ?? facet.caption;
}

export function getFlavorImpressions(specimen: HoneySpecimen): FlavorImpression[] {
  return (
    FLAVOR_IMPRESSIONS[specimen.id] ?? [
      { motif: "flower", label: specimen.flavorSummary[0] ?? "Floral" },
      { motif: "honey", label: specimen.flavorSummary[1] ?? "Sweet" },
      { motif: "molasses", label: specimen.flavorSummary[2] ?? "Warm notes" },
    ]
  );
}
