import type { HoneySpecimen, SensoryFacet } from "./honeySpecimens";

export interface TastingMoment {
  id: "first" | "opens" | "stays";
  label: string;
  title: string;
  story: string;
  notes: string[];
  sourceLabel: string;
  sourceUrl: string;
}

export interface HoneySensoryStory {
  title: string;
  introduction: string;
  facets: Record<SensoryFacet["id"], { story: string; invitation: string }>;
  palateHeadline: string;
  palateDescriptors: string[];
  palateReference: { caption: string; label: string; url: string };
  tastingMoments: [TastingMoment, TastingMoment, TastingMoment];
  tastingExperiment: { title: string; instruction: string };
}

const CLOVER = "https://www.airborne.co.nz/products/creamed-clover-honey";
const CLOVER_FINISH =
  "https://www.webstaurantstore.com/documents/nutrition/natural_clover_honey_specsheet.pdf";
const ORANGE = "https://hanihoneycompany.com/product/orangeblossom/";
const ORANGE_VARIETY = "https://savannahbee.com/products/orange-blossom-honey";
const BUCKWHEAT =
  "https://www.amesfarm.com/collections/minnesota-honey/products/raw-buckwheat-honey";
const BUCKWHEAT_FRUIT =
  "https://www.amesfarm.com/collections/single-source-raw-honey/products/buckwheat-honey";
const PANEL = "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf";

const STORIES: Record<string, HoneySensoryStory> = {
  "white-clover-01": {
    title: "A soft beginning. A small, lingering bloom.",
    introduction:
      "Let the pasture story become a spoonful. Clover’s quieter character rewards a little attention: pale light, a delicate scent, then the rounded comfort of a creamed honey melting on the tongue.",
    facets: {
      sight: {
        story:
          "Hold the jar where daylight can pass through it. Liquid clover can catch a pale straw glow; fine-creamed honey turns softly opaque, like ivory. One floral source can have more than one way of holding the light.",
        invitation:
          "Tilt the spoon over a white plate. Notice transparency before you name the shade.",
      },
      aroma: {
        story:
          "Bring the cup close and take a small breath. Clover’s floral impression is gentle, so give it space. A pause between two sniffs can make a quiet scent easier to notice than one long breath.",
        invitation: "Warm the covered cup in your palm, uncover it, and return for a second smell.",
      },
      palate: {
        story:
          "Take a little, and let it melt. Sweetness is the opening; the pleasure is in the smaller impressions that follow. Published creamed-clover notes give us vanilla, butter and a delicate floral thread to look for.",
        invitation:
          "Keep your mouth closed and breathe out gently through your nose. Choose the notes your spoonful actually brings to mind.",
      },
      texture: {
        story:
          "A liquid spoonful slips across the tongue. A fine-creamed one settles there first, then slowly softens. Notice the difference between a silky coating and individual crystals: the mouth tells a story the eye cannot finish.",
        invitation:
          "If you have both forms, compare liquid and creamed honey at the same room temperature.",
      },
      finish: {
        story:
          "After the sweetness, wait a moment. Clover may leave a light floral memory, gentle enough to miss if you hurry into the next bite. Follow that last impression until you are ready for a sip of water.",
        invitation:
          "Name the final impression separately from the first taste. They need not be the same.",
      },
    },
    palateHeadline: "Soft sweetness, vanilla and a buttery turn",
    palateDescriptors: [
      "Gentle sweetness",
      "Delicate floral",
      "Vanilla impression",
      "Buttery impression",
    ],
    palateReference: {
      caption:
        "Airborne’s New Zealand creamed-clover example describes delicate vanilla, buttery and creamy impressions. These guide a possible tasting, without assigning every note or its order to all clover harvests.",
      label: "Airborne · New Zealand creamed clover",
      url: CLOVER,
    },
    tastingMoments: [
      {
        id: "first",
        label: "First taste",
        title: "A gentle welcome",
        story:
          "Let a small dab soften on the tongue. Start with the sweetness and the delicate floral impression before reaching for more elaborate words.",
        notes: ["Sweet", "Soft floral"],
        sourceLabel: "Airborne · Clover character",
        sourceUrl: CLOVER,
      },
      {
        id: "opens",
        label: "As it opens",
        title: "The comfort of vanilla and butter",
        story:
          "In Airborne’s creamed example, the flavor is likened to vanilla and butter. Think of those as familiar reference points for a rounded taste, with the flowers still in the background.",
        notes: ["Vanilla-like", "Buttery", "Rounded"],
        sourceLabel: "Airborne · Creamed-clover example",
        sourceUrl: CLOVER,
      },
      {
        id: "stays",
        label: "After the spoon",
        title: "A quiet floral memory",
        story:
          "Once you swallow, leave a little silence. A published clover profile describes a light floral finish; see whether that is the impression your own sample leaves behind.",
        notes: ["Light floral finish", "Gentle sweetness"],
        sourceLabel: "Monarch’s Choice · Clover finish example",
        sourceUrl: CLOVER_FINISH,
      },
    ],
    tastingExperiment: {
      title: "Try a quieter bite",
      instruction:
        "Taste a little honey, then a bite of plain ricotta or fresh bread. Try them together and notice whether the delicate vanilla and floral impressions become easier to find.",
    },
  },
  "orange-blossom-02": {
    title: "The grove opens in a spoonful.",
    introduction:
      "Follow the blossom beyond the tree. This tasting moves from a golden glance to a fragrant cup, a sweet opening and the citrus-like trace that can return after the spoon is gone.",
    facets: {
      sight: {
        story:
          "Turn the jar slowly toward the light. Look for gold along the thin edge and deeper amber where the honey gathers. Orange blossom has a range of colors; the light gives you a first impression before the scent tells you more.",
        invitation:
          "Look at a thin smear and a deeper spoonful side by side. Then consult the Pfund guide.",
      },
      aroma: {
        story:
          "Lift the cup and think of a citrus tree in flower. The published Florida reference gives us a perfumed floral and citrus impression. Let the scent arrive, pause, and return to see which part you notice first.",
        invitation:
          "Try two short smells with a pause between them. Find your own word for the blossom perfume.",
      },
      palate: {
        story:
          "The first touch is sweet. As the honey warms in your mouth, turn your attention toward its fragrant side: flowers, a lifted citrus impression, then the small changes that appear as you breathe out through your nose.",
        invitation:
          "Taste once for sweetness and again for aroma. Notice how many of your flavor words come from that second breath.",
      },
      texture: {
        story:
          "Watch a little honey leave the spoon, then feel what the eye could only suggest. A liquid orange blossom reference is described as smooth and pourable. In your mouth, notice the coating, the slip and any small crystals.",
        invitation:
          "Keep temperature in mind: a warm pour and a cool spoonful can tell different texture stories.",
      },
      finish: {
        story:
          "Swallow and wait for the last phrase. A broader orange blossom reference describes a subtle citrus ending. See whether the floral impression stays, shifts or fades in your own sample before taking another taste.",
        invitation:
          "Pause before a sip of water. Name what remains after the first sweetness has passed.",
      },
    },
    palateHeadline: "A sweet opening, blossom perfume, a citrus echo",
    palateDescriptors: [
      "Pronounced sweetness",
      "Blossom-like",
      "Fragrant citrus",
      "Subtle citrus finish",
    ],
    palateReference: {
      caption:
        "Hani’s Florida example supports the sweet, floral and citrus-perfume discussion. Savannah Bee supplies a broader variety reference for the citrus ending. This sequence is a tasting invitation; individual harvests can unfold differently.",
      label: "Hani · Florida orange blossom",
      url: ORANGE,
    },
    tastingMoments: [
      {
        id: "first",
        label: "First taste",
        title: "A bright, sweet opening",
        story:
          "Start with a very small spoonful. Hani describes pronounced sweetness in its Florida example; let that first impression settle before deciding what the flavor reminds you of.",
        notes: ["Sweet", "Bright impression"],
        sourceLabel: "Hani · Florida producer example",
        sourceUrl: ORANGE,
      },
      {
        id: "opens",
        label: "As it opens",
        title: "Flowers become flavor",
        story:
          "Breathe out gently through your nose. The floral and citrus-like perfume becomes part of the taste: a way to follow the blossom’s character from the cup into the mouth.",
        notes: ["Floral perfume", "Citrus blossom", "Fragrant"],
        sourceLabel: "Hani · Floral and citrus impressions",
        sourceUrl: ORANGE,
      },
      {
        id: "stays",
        label: "After the spoon",
        title: "The grove’s last echo",
        story:
          "Savannah Bee’s variety notes describe a subtle citrus ending. Look for that small return of fragrance after swallowing, then notice how your own honey brings the tasting to a close.",
        notes: ["Subtle citrus", "Floral trace"],
        sourceLabel: "Savannah Bee · Broader variety reference",
        sourceUrl: ORANGE_VARIETY,
      },
    ],
    tastingExperiment: {
      title: "Give the blossom a savory neighbor",
      instruction:
        "Try the honey alone, then with a little aged cheese or a fresh fig. Notice how salt or ripe fruit changes your attention to its floral sweetness.",
    },
  },
  "buckwheat-03": {
    title: "A darker spoonful takes its time.",
    introduction:
      "The pale buckwheat flower gives us a surprising contrast: dark honey with a much louder voice. Make room for malt, molasses and earth, then see whether a more unexpected fruit note comes into view.",
    facets: {
      sight: {
        story:
          "Look into the center of the spoon, where the honey can seem almost brown. Then tip it and find the amber at the edge. The small, pale flowers have left a honey whose color tells a very different visual story.",
        invitation:
          "Compare a thin edge with a deep pool. Record the actual sample’s color rather than reading it from the screen.",
      },
      aroma: {
        story:
          "Start a little farther from the cup. Buckwheat can have an assertive, earthy scent; sensory-panel descriptions also include pungent impressions. Take a short breath, step back, and return to discover the quieter notes around that first strong greeting.",
        invitation:
          "Smell once for intensity, pause, then smell again for character. Write down both.",
      },
      palate: {
        story:
          "Let the sweetness land, then follow the darker notes beneath it. Malt and molasses are useful starting points. Another Ames Farm example adds plum, cherry and a hint of tobacco, giving us a wider vocabulary to explore.",
        invitation:
          "Taste slowly enough to separate the broad impression from a smaller, more specific note. Keep only the words that fit your sample.",
      },
      texture: {
        story:
          "Give the spoonful time to spread. Notice how much of the mouth it coats and whether it feels smooth or carries crystals. A bold flavor can make honey feel weighty, so check the physical texture separately from its aromatic intensity.",
        invitation:
          "Observe coating, flow and grain as three different sensations. Record whether your honey is liquid or crystallized.",
      },
      finish: {
        story:
          "After swallowing, the tasting may keep speaking. Panel notes describe lingering molasses and brown-sugar impressions. Follow whichever note remains in your own sample; the last impression can be a different one from the first.",
        invitation: "Wait before your next bite. Notice which flavor is the last to leave.",
      },
    },
    palateHeadline: "Malt and molasses, with room for dark fruit",
    palateDescriptors: [
      "Malty",
      "Molasses-like",
      "Earthy",
      "Plum / cherry in a producer example",
      "A hint of tobacco in that example",
    ],
    palateReference: {
      caption:
        "Ames Farm’s Minnesota reference describes malt, earth and molasses. Its separate single-source buckwheat page reports plum, cherry and a hint of tobacco. These are published example descriptors, with no expectation that every harvest carries every note.",
      label: "Ames Farm · Buckwheat producer examples",
      url: BUCKWHEAT_FRUIT,
    },
    tastingMoments: [
      {
        id: "first",
        label: "First taste",
        title: "Sweetness with a darker edge",
        story:
          "Begin with the familiar sweetness, then notice its malty, molasses-like character. Ames Farm’s Minnesota example offers those words as a starting point for this bolder spoonful.",
        notes: ["Molasses-like", "Malty", "Robust"],
        sourceLabel: "Ames Farm · Minnesota buckwheat",
        sourceUrl: BUCKWHEAT,
      },
      {
        id: "opens",
        label: "As it opens",
        title: "Earth, fruit and an unexpected dry note",
        story:
          "A separate Ames Farm example describes plum, cherry and a small tobacco-like note around an earthy center. Treat them as possibilities to look for, and allow your sample to suggest a different combination.",
        notes: ["Earthy", "Plum / cherry", "Hint of tobacco"],
        sourceLabel: "Ames Farm · Single-source tasting example",
        sourceUrl: BUCKWHEAT_FRUIT,
      },
      {
        id: "stays",
        label: "After the spoon",
        title: "The darker notes stay a little longer",
        story:
          "The sensory-panel reference records a lingering molasses or brown-sugar aftertaste. Follow the note that stays with you, then rinse with water before returning for another small taste.",
        notes: ["Molasses", "Brown-sugar impression", "Persistent flavor"],
        sourceLabel: "National Honey Board · Sensory-panel examples",
        sourceUrl: PANEL,
      },
    ],
    tastingExperiment: {
      title: "Find a bite with enough character",
      instruction:
        "Taste the honey alongside dark rye or a little strong cheese. Compare the bite with and without honey, and notice whether malt, fruit or earthy notes become more apparent.",
    },
  },
};

export function enrichHoneySensory(specimen: HoneySpecimen): HoneySpecimen {
  const sensoryStory = STORIES[specimen.id];
  if (!sensoryStory) return specimen;
  const additionalSources = sensoryStory.tastingMoments.map((moment) => ({
    label: moment.sourceLabel,
    url: moment.sourceUrl,
  }));
  const sources = [...specimen.sources];
  for (const source of additionalSources) {
    if (!sources.some((existing) => existing.url === source.url)) sources.push(source);
  }
  return {
    ...specimen,
    sensoryStory,
    sensoryFacets: specimen.sensoryFacets.map((facet) =>
      facet.id === "palate"
        ? {
            ...facet,
            headline: sensoryStory.palateHeadline,
            descriptors: sensoryStory.palateDescriptors,
            caption: sensoryStory.palateReference.caption,
            sourceLabel: sensoryStory.palateReference.label,
            sourceUrl: sensoryStory.palateReference.url,
          }
        : facet,
    ),
    flavorSummary: sensoryStory.palateDescriptors.slice(0, 4),
    sources,
  };
}
