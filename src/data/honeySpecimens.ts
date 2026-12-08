import { publicAsset } from "../lib/publicAsset";
import { FLORIDA_HONEY_PROFILES } from "./floridaHoneyProfiles";
import { enrichHoneySensory, type HoneySensoryStory } from "./honeySensoryStories";

export type JarShape = "cylinder" | "hexagonal" | "apothecary";
export type FlavorFilterTag = "mild" | "floral" | "fruity" | "bold";

export interface LandscapePin {
  id: string;
  code: string;
  title: string;
  zoneLabel: string;
  xPercent: number;
  yPercent: number;
  caption: string;
  microDetail: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FlightWaypoint {
  id: string;
  stepNumber: number;
  title: string;
  distanceLabel: string;
  x: number;
  y: number;
  caption: string;
  ecologicalNote: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SensoryFacet {
  id: "sight" | "aroma" | "palate" | "texture" | "finish";
  label: string;
  headline: string;
  descriptors: string[];
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface FoodPairingOption {
  id: string;
  title: string;
  category: string;
  whyItWorks: string;
  servingTip: string;
  balance: {
    sweetness: number;
    richness: number;
    contrast: number;
  };
  imageUrl: string;
  imageAlt: string;
}

export interface HoneySpecimen {
  id: string;
  archiveCode: string;
  monogram: string;
  referenceSubline: string;
  profileLabel: string;
  name: string;
  shortLandscapeTitle: string;
  subtitle: string;
  storyType: "complete" | "profile";
  profileNote: string;
  flowerType: "clover" | "citrus" | "buckwheat" | "palmetto" | "mixed";
  floralSource: string;
  nectarSources: { commonName: string; botanicalName: string }[];
  originMixNote: string;
  botanicalName: string;
  originRegion: string;
  originStory: string;
  regionalReference?: {
    title: string;
    url: string;
    region: string;
    reportedHarvest?: string;
    note: string;
  };
  floralDescription: string;
  crystallizationNote: string;
  sources: { label: string; url: string }[];
  seasonWindow: string;
  habitatSummary: string;
  colorName: string;
  colorHex: string;
  colorSecondaryHex: string;
  colorShadowHex: string;
  colorPosition: number; // 0–100 visual guide, not a measured Pfund value
  viscosityLabel: string;
  illustratedBodyLevel: number; // Drawing parameter; no measured viscosity is assigned
  jarShape: JarShape;
  shelfPosition: "left" | "center" | "right";
  filterTags: FlavorFilterTag[];
  teaserTags: [string, string, string];
  aromaSummary: string[];
  flavorSummary: string[];
  pairingHeadline: string;
  pairingSummary: string;
  landscapeImageUrl: string;
  landscapeImageAlt: string;
  honeyMacroUrl: string;
  honeyMacroAlt: string;
  pairingImageUrl: string;
  pairingImageAlt: string;
  // Additional fields for expanded story scenes
  landscapePins?: LandscapePin[];
  flightWaypoints?: FlightWaypoint[];
  sensoryFacets: SensoryFacet[];
  sensoryStory?: HoneySensoryStory;
  flavorFamilies: string[];
  foodPairings?: FoodPairingOption[];
}

const ORIGINAL_HONEY_PROFILES: HoneySpecimen[] = [
  {
    id: "white-clover-01",
    archiveCode: "ARC-01",
    monogram: "WC",
    referenceSubline: "VARIETY 01",
    name: "White Clover Honey",
    shortLandscapeTitle: "New Zealand Pastures",
    subtitle: "White clover · Trifolium repens",
    storyType: "complete",
    seasonWindow: "December–January · New Zealand",
    habitatSummary: "White clover growing among grasses in temperate pasture.",
    colorName: "Pale Straw to Light Gold",
    colorHex: "#DFB456",
    colorSecondaryHex: "#F5DF9E",
    colorShadowHex: "#B28428",
    viscosityLabel: "Liquid or Fine-Creamed",
    jarShape: "apothecary",
    shelfPosition: "center",
    filterTags: ["mild", "floral"],
    teaserTags: ["Mild", "Softly Floral", "Creams Readily"],
    aromaSummary: ["Soft floral", "Light sweet impression"],
    flavorSummary: ["Sweet", "Mild floral", "Possible waxy note"],
    pairingHeadline: "Fresh Ricotta & Country Sourdough",
    pairingSummary:
      "Try a small drizzle over ricotta and warm toast, then compare it with an unadorned bite.",
    landscapeImageUrl: publicAsset("/images/botanical/white-clover-flower.jpg"),
    landscapeImageAlt: "White clover flower head with many pale florets above green leaves",
    honeyMacroUrl: publicAsset("/images/honey/photo-1613548058193-1cd24c1bebcf.jpg"),
    honeyMacroAlt: "Golden honey flowing in a luminous ribbon from a wooden dipper into glass",
    pairingImageUrl: publicAsset("/images/honey/photo-1789676062016-fefd691a4c88.jpg"),
    pairingImageAlt: "Rustic table with sliced pear, fig, cultured butter, and country bread",
    landscapePins: [
      {
        id: "clover-head",
        code: "BLOOM",
        title: "Many Florets, One Head",
        zoneLabel: "White clover · Flower study",
        xPercent: 47,
        yPercent: 43,
        caption:
          "Each rounded head holds many small florets. A forager can work across the cluster while the colony gathers nectar from the flowering pasture.",
        microDetail: "Botanical source · Trifolium repens",
        imageUrl: publicAsset("/images/botanical/white-clover-flower.jpg"),
        imageAlt: "White clover flower head with many pale florets above green leaves",
      },
      {
        id: "clover-leaves",
        code: "LEAF",
        title: "The Three-Part Leaf",
        zoneLabel: "Pasture floor · Plant identification",
        xPercent: 22,
        yPercent: 75,
        caption:
          "White clover spreads low through grass. Its three leaflets and pale flower heads help distinguish it from neighboring pasture plants.",
        microDetail: "Plant family · Fabaceae",
        imageUrl: publicAsset("/images/botanical/white-clover-leaves.jpg"),
        imageAlt: "A white-clover leaf with three rounded green leaflets",
      },
      {
        id: "clover-season",
        code: "SEASON",
        title: "A Southern Summer Bloom",
        zoneLabel: "New Zealand · Growing-region example",
        xPercent: 77,
        yPercent: 68,
        caption:
          "Airborne Honey describes the main New Zealand clover crop as usually mid-December to late January. Weather can shift or extend that window.",
        microDetail: "Flowering conditions and harvest timing vary by place and year.",
        imageUrl: publicAsset("/images/botanical/white-clover-flower.jpg"),
        imageAlt: "White clover flower head with many pale florets above green leaves",
      },
    ],
    flightWaypoints: [
      {
        id: "flight-hive-exit",
        stepNumber: 1,
        title: "Leave the Colony",
        distanceLabel: "Start · Colony entrance",
        x: 130,
        y: 235,
        caption: "A foraging worker leaves the colony to collect nectar from flowering plants.",
        ecologicalNote: "A teaching route, rather than a tracked flight.",
        imageUrl: publicAsset("/images/honey/photo-1777306086149-48c4e11e28ee.jpg"),
        imageAlt: "Hexagonal honeycomb cells filled with glistening pale golden honey",
      },
      {
        id: "flight-first-patch",
        stepNumber: 2,
        title: "Visit the Clover Florets",
        distanceLabel: "Flower visits · Nectar gathering",
        x: 345,
        y: 115,
        caption:
          "At white clover, the bee gathers nectar from the small florets in each head and carries it in its nectar crop.",
        ecologicalNote: "The nectar source helps shape the honey’s character.",
        imageUrl: publicAsset("/images/botanical/white-clover-flower.jpg"),
        imageAlt: "White clover flower head with many pale florets above green leaves",
      },
      {
        id: "flight-second-patch",
        stepNumber: 3,
        title: "Carry Nectar Home",
        distanceLabel: "Return · Nectar transfer",
        x: 615,
        y: 165,
        caption:
          "Returning foragers transfer nectar to workers in the colony. Pollen carried on the bee’s body is a separate resource from nectar.",
        ecologicalNote: "Nectar becomes honey; pollen provides food for the colony.",
        imageUrl: publicAsset("/images/honey/photo-1600752384899-7d3dcbb2428c.jpg"),
        imageAlt: "Honeybee dusted with pollen grains perched on a violet blossom",
      },
      {
        id: "flight-return-comb",
        stepNumber: 4,
        title: "Ripen in Wax Comb",
        distanceLabel: "Wax cells · Ripening and capping",
        x: 390,
        y: 285,
        caption:
          "Workers add enzymes and remove water from nectar. Ripe honey is stored in wax cells and covered with wax caps.",
        ecologicalNote: "General honey-making process · University of Delaware Apiary.",
        imageUrl: publicAsset("/images/honey/photo-1773957949187-c7e9b989bcbf.jpg"),
        imageAlt: "Cut comb glistening with thick ripened golden honey",
      },
    ],
    sensoryFacets: [
      {
        id: "sight",
        label: "Color",
        headline: "Pale straw to light gold",
        descriptors: ["Pale", "Light gold", "Creaming changes opacity"],
        caption:
          "Airborne reports a typical New Zealand clover range of 10–35 mm Pfund. This is a published varietal reference; the illustrated jar has no measured batch reading.",
        sourceLabel: "Airborne Honey · Clover color",
        sourceUrl: "https://www.airborne.co.nz/pages/clover",
      },
      {
        id: "aroma",
        label: "Aroma",
        headline: "A gentle floral nose",
        descriptors: ["Soft floral", "Light sweet impression"],
        caption:
          "Published clover profiles describe light, sweet floral aromas. Warm the tasting cup gently in your hand and notice how your sample opens.",
        sourceLabel: "Monarch’s Choice · Clover profile example",
        sourceUrl:
          "https://www.webstaurantstore.com/documents/nutrition/natural_clover_honey_specsheet.pdf",
      },
      {
        id: "palate",
        label: "Taste / flavor",
        headline: "Mild sweetness, softly floral",
        descriptors: ["Sweet", "Mild floral", "Possible waxy note"],
        caption:
          "Clover is commonly described as mild and flowery. Panel work also records a waxy impression in some samples; choose the words that match your own spoonful.",
        sourceLabel: "National Honey Board · Sensory panel study",
        sourceUrl: "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf",
      },
      {
        id: "texture",
        label: "Texture / mouthfeel",
        headline: "Smooth liquid or fine-creamed",
        descriptors: ["Fluid when liquid", "Fine crystals when creamed", "Spreadable"],
        caption:
          "Clover may be liquid or creamed. Controlled fine crystallization gives creamed honey a smooth, spreadable feel; compare flow, coating and grain separately.",
        sourceLabel: "Airborne Honey · Creamed honey",
        sourceUrl: "https://www.airborne.co.nz/pages/creamed-honey",
      },
      {
        id: "finish",
        label: "Finish / aftertaste",
        headline: "Gentle sweetness, a light floral trace",
        descriptors: ["Light floral finish", "Observe persistence"],
        caption:
          "A published clover supplier profile describes a light floral finish. After swallowing, notice whether your own sample clears quickly or leaves a longer sweet, floral impression.",
        sourceLabel: "Monarch’s Choice · Clover profile example",
        sourceUrl:
          "https://www.webstaurantstore.com/documents/nutrition/natural_clover_honey_specsheet.pdf",
      },
    ],
    foodPairings: [
      {
        id: "pairing-ricotta-toast",
        title: "Fresh Ricotta & Sourdough",
        category: "Cultured Dairy & Grain",
        whyItWorks:
          "Try the mild honey against cool ricotta and a toasted crust. Compare both bites and decide which balance you prefer.",
        servingTip: "Drizzle just before serving over warm, lightly salted crust.",
        balance: {
          sweetness: 3,
          richness: 3,
          contrast: 4,
        },
        imageUrl: publicAsset("/images/honey/photo-1789676062016-fefd691a4c88.jpg"),
        imageAlt: "Artisan country bread with soft butter, ripe pear, and fig on timber",
      },
      {
        id: "pairing-figs-walnuts",
        title: "Quartered Figs & Walnuts",
        category: "Orchard Fruit & Nut",
        whyItWorks:
          "Try fruit and walnuts first, then add a little clover honey. Notice whether sweetness or nuttiness becomes more noticeable.",
        servingTip: "Finish with a pinch of flaky sea salt.",
        balance: {
          sweetness: 4,
          richness: 2,
          contrast: 5,
        },
        imageUrl: publicAsset("/images/honey/photo-1790293840947-e26d5764a7d6.jpg"),
        imageAlt: "Fresh ripe figs nestled in a ribbed glass bowl over natural linen",
      },
      {
        id: "pairing-herbal-infusion",
        title: "Steeped Herbal Tisane",
        category: "Warm Infusion",
        whyItWorks: "Add a little at a time and compare the infusion before and after sweetening.",
        servingTip: "Stir in once tea cools slightly below boiling.",
        balance: {
          sweetness: 2,
          richness: 1,
          contrast: 3,
        },
        imageUrl: publicAsset("/images/honey/photo-1536788567643-8c2368376526.jpg"),
        imageAlt: "Warm cup of tea beside a small glass jar of golden honey",
      },
    ],
    profileLabel: "White clover · Varietal field guide",
    flowerType: "clover",
    floralSource: "White clover",
    botanicalName: "Trifolium repens",
    originRegion: "New Zealand pastures",
    originStory:
      "White clover is a major nectar source in New Zealand’s grazed pastures. Its flowering heads rise above the grass through the southern summer, offering bees many small florets in one visit.",
    floralDescription:
      "A rounded head of small white florets, often pink-tinged, above three-part leaves. Look closely: the head is a collection of flowers, rather than a single blossom.",
    crystallizationNote:
      "Clover honey tends to crystallize readily. Fine crystals can give creamed clover honey its smooth, spreadable texture.",
    profileNote:
      "A real floral variety. These notes describe typical character; each harvest has its own balance.",
    colorPosition: 16,
    sources: [
      {
        label: "Airborne Honey · New Zealand clover and crop timing",
        url: "https://www.airborne.co.nz/pages/clover",
      },
      {
        label: "NC State Extension · White clover botany",
        url: "https://plants.ces.ncsu.edu/plants/trifolium-repens/",
      },
      {
        label: "HonestBee · How floral nectar shapes honey",
        url: "https://honestbeeltd.com/faqs/how-do-the-type-of-flowers-affect-honey",
      },
      {
        label: "Airborne Honey · Fine-crystal creamed honey",
        url: "https://www.airborne.co.nz/pages/creamed-honey",
      },
      {
        label: "Monarch’s Choice · Clover profile example",
        url: "https://www.webstaurantstore.com/documents/nutrition/natural_clover_honey_specsheet.pdf",
      },
      {
        label: "National Honey Board · Sensory panel study",
        url: "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf",
      },
    ],
    nectarSources: [
      {
        commonName: "White clover",
        botanicalName: "Trifolium repens",
      },
    ],
    originMixNote:
      "This profile follows white clover as a characteristic source. Other co-flowering plants may contribute nectar; the full mix depends on the actual harvest.",
    flavorFamilies: ["Floral"],
    illustratedBodyLevel: 2,
  },
  {
    id: "orange-blossom-02",
    archiveCode: "ARC-02",
    monogram: "OB",
    referenceSubline: "VARIETY 02",
    name: "Orange Blossom Honey",
    shortLandscapeTitle: "Florida Citrus Groves",
    subtitle: "Citrus flowers · Citrus spp.",
    storyType: "profile",
    seasonWindow: "Late winter–spring · Florida",
    habitatSummary: "Flowering citrus trees in warm, frost-sensitive groves.",
    colorName: "Light Gold to Amber",
    colorHex: "#D69B36",
    colorSecondaryHex: "#F2CF79",
    colorShadowHex: "#94601B",
    viscosityLabel: "Smooth & Pourable",
    jarShape: "hexagonal",
    shelfPosition: "left",
    filterTags: ["floral", "fruity"],
    teaserTags: ["Citrus Blossom", "Fragrant", "Sweet"],
    aromaSummary: ["Floral", "Citrus blossom", "Fragrant"],
    flavorSummary: ["Sweet", "Floral", "Subtle citrus"],
    pairingHeadline: "Cheese, Figs & Walnuts",
    pairingSummary:
      "Try its floral sweetness alongside cheese and ripe fruit. Use a small drizzle so you can still taste each ingredient.",
    landscapeImageUrl: publicAsset("/images/botanical/orange-blossom.jpg"),
    landscapeImageAlt: "A white sweet-orange blossom surrounded by buds and glossy green leaves",
    honeyMacroUrl: publicAsset("/images/honey/photo-1558642452-9d2a7deb7f62.jpg"),
    honeyMacroAlt: "Rich amber honey jar beside golden cut honeycomb",
    pairingImageUrl: publicAsset("/images/honey/photo-1758227489196-d6826624bfaf.jpg"),
    pairingImageAlt: "Aged cheese wedges, walnuts, and figs arranged on a tasting board",
    profileLabel: "Orange blossom · Varietal field guide",
    flowerType: "citrus",
    floralSource: "Orange & other citrus blossoms",
    botanicalName: "Citrus × sinensis & other Citrus spp.",
    originRegion: "Central & South Florida",
    originStory:
      "In Florida’s citrus groves, bees visit fragrant orange and other citrus flowers. The honey’s floral, citrus-like aroma begins with nectar from the blossoms, rather than the fruit’s juice.",
    floralDescription:
      "Sweet orange bears fragrant white flowers among glossy evergreen leaves. The familiar orange fruit develops after flowering; the blossom is the bee’s nectar stop.",
    crystallizationNote:
      "Orange blossom honey is often sold liquid. Its eventual crystallization depends on the nectar blend, temperature and storage.",
    profileNote:
      "A real citrus-flower variety. Bloom dates and the mix of citrus nectar vary between groves and years.",
    colorPosition: 36,
    sources: [
      {
        label: "Hani Honey Company · Florida orange blossom profile",
        url: "https://hanihoneycompany.com/product/orangeblossom/",
      },
      {
        label: "UF/IFAS · Florida flowering and honey-flow calendar",
        url: "https://ask.ifas.ufl.edu/publication/IN848",
      },
      {
        label: "NC State Extension · Sweet orange botany",
        url: "https://plants.ces.ncsu.edu/plants/citrus-x-sinensis/",
      },
      {
        label: "HonestBee · Floral character and texture",
        url: "https://honestbeeltd.com/faqs/how-do-the-type-of-flowers-affect-honey",
      },
      {
        label: "National Honey Board · Citrus combinations and wildflower honey",
        url: "https://www.bjcp.org/wp-content/uploads/2019/05/FS_FloralSourceGuide.pdf",
      },
      {
        label: "Savannah Bee · Orange blossom tasting notes",
        url: "https://savannahbee.com/products/orange-blossom-honey",
      },
    ],
    flightWaypoints: [
      {
        id: "flight-hive-exit",
        stepNumber: 1,
        title: "Leave the Colony",
        distanceLabel: "Start · Colony entrance",
        x: 130,
        y: 235,
        caption: "A foraging worker leaves the colony to collect nectar from flowering plants.",
        ecologicalNote: "A teaching route, rather than a tracked flight.",
        imageUrl: publicAsset("/images/honey/photo-1777306086149-48c4e11e28ee.jpg"),
        imageAlt: "Hexagonal honeycomb cells filled with glistening pale golden honey",
      },
      {
        id: "flight-first-patch",
        stepNumber: 2,
        title: "Visit the Flowering Plants",
        distanceLabel: "Flower visits · Nectar gathering",
        x: 345,
        y: 115,
        caption:
          "At orange & other citrus blossoms, the forager gathers nectar and carries it in its nectar crop.",
        ecologicalNote: "The nectar source helps shape the honey’s character.",
        imageUrl: publicAsset("/images/botanical/orange-blossom.jpg"),
        imageAlt: "A white sweet-orange blossom surrounded by buds and glossy green leaves",
      },
      {
        id: "flight-second-patch",
        stepNumber: 3,
        title: "Carry Nectar Home",
        distanceLabel: "Return · Nectar transfer",
        x: 615,
        y: 165,
        caption:
          "Returning foragers transfer nectar to workers in the colony. Pollen carried on the bee’s body is a separate resource from nectar.",
        ecologicalNote: "Nectar becomes honey; pollen provides food for the colony.",
        imageUrl: publicAsset("/images/honey/photo-1600752384899-7d3dcbb2428c.jpg"),
        imageAlt: "Honeybee dusted with pollen grains perched on a violet blossom",
      },
      {
        id: "flight-return-comb",
        stepNumber: 4,
        title: "Ripen in Wax Comb",
        distanceLabel: "Wax cells · Ripening and capping",
        x: 390,
        y: 285,
        caption:
          "Workers add enzymes and remove water from nectar. Ripe honey is stored in wax cells and covered with wax caps.",
        ecologicalNote: "General honey-making process · University of Delaware Apiary.",
        imageUrl: publicAsset("/images/honey/photo-1773957949187-c7e9b989bcbf.jpg"),
        imageAlt: "Cut comb glistening with thick ripened golden honey",
      },
    ],
    nectarSources: [
      {
        commonName: "Sweet orange",
        botanicalName: "Citrus × sinensis",
      },
      {
        commonName: "Other citrus species",
        botanicalName: "Citrus spp.",
      },
    ],
    originMixNote:
      "Orange blossom honey can come from a combination of citrus sources. The particular citrus mix, and any nectar from other nearby flowers, varies by grove and harvest.",
    sensoryFacets: [
      {
        id: "sight",
        label: "Color",
        headline: "Light gold through amber",
        descriptors: ["Golden", "Amber tones", "Harvest-dependent"],
        caption:
          "Orange blossom is often light-colored, while some Florida producer profiles describe a more amber honey. Record the color of the actual sample before choosing a Pfund class.",
        sourceLabel: "Hani Honey · Florida orange blossom",
        sourceUrl: "https://hanihoneycompany.com/product/orangeblossom/",
      },
      {
        id: "aroma",
        label: "Aroma",
        headline: "Blossom perfume with a citrus lift",
        descriptors: ["Floral", "Citrus blossom", "Fragrant"],
        caption:
          "Hani’s Florida reference describes a floral, citrus-like perfume and medium aroma intensity. Smell first, then pause and return to the cup to see which impression remains.",
        sourceLabel: "Hani Honey · Florida producer reference",
        sourceUrl: "https://hanihoneycompany.com/product/orangeblossom/",
      },
      {
        id: "palate",
        label: "Taste / flavor",
        headline: "Sweet, floral and subtly citrus-like",
        descriptors: ["Sweet", "Floral", "Subtle citrus"],
        caption:
          "Hani’s published Florida example emphasizes pronounced sweetness and medium flavor intensity. Notice the sweetness, then the floral and citrus-like impressions as you breathe out through your nose.",
        sourceLabel: "Hani Honey · Florida producer reference",
        sourceUrl: "https://hanihoneycompany.com/product/orangeblossom/",
      },
      {
        id: "texture",
        label: "Texture / mouthfeel",
        headline: "Smooth and pourable when liquid",
        descriptors: ["Smooth", "Pourable", "Light coating"],
        caption:
          "Broader orange blossom references describe a smooth, pourable liquid honey. This is a variety reference, not a measurement of the Florida example. Temperature and crystals can change the mouthfeel.",
        sourceLabel: "Savannah Bee · Broader variety reference",
        sourceUrl: "https://savannahbee.com/products/orange-blossom-honey",
      },
      {
        id: "finish",
        label: "Finish / aftertaste",
        headline: "A floral tail with subtle citrus",
        descriptors: ["Floral aftertaste", "Subtle citrus ending"],
        caption:
          "Broader orange blossom notes describe a subtle citrus ending. Use the floral and citrus impressions as tasting prompts, rather than a recorded finish for the Florida example. Notice what lingers after the sweetness fades.",
        sourceLabel: "Savannah Bee · Broader variety reference",
        sourceUrl: "https://savannahbee.com/products/orange-blossom-honey",
      },
    ],
    flavorFamilies: ["Floral", "Fruity"],
    illustratedBodyLevel: 3,
  },
  {
    id: "buckwheat-03",
    archiveCode: "ARC-03",
    monogram: "BW",
    referenceSubline: "VARIETY 03",
    name: "Buckwheat Honey",
    shortLandscapeTitle: "Minnesota Buckwheat Fields",
    subtitle: "Buckwheat flowers · Fagopyrum esculentum",
    storyType: "profile",
    seasonWindow: "Summer–fall · Depends on sowing",
    habitatSummary: "Flowering buckwheat grown as an annual field or cover crop.",
    colorName: "Deep Amber-Brown",
    colorHex: "#5E3419",
    colorSecondaryHex: "#874D27",
    colorShadowHex: "#381C0B",
    viscosityLabel: "Full-Bodied; State Varies",
    jarShape: "cylinder",
    shelfPosition: "right",
    filterTags: ["bold"],
    teaserTags: ["Malty", "Earthy", "Molasses-Like"],
    aromaSummary: ["Earthy", "Pungent", "Malty impression"],
    flavorSummary: ["Molasses-like", "Malty", "Earthy"],
    pairingHeadline: "Dark Rye & Strong Cheese",
    pairingSummary:
      "Try a thin ribbon with dark rye, a strong cheese or toasted nuts, and notice how the balance changes.",
    landscapeImageUrl: publicAsset("/images/botanical/buckwheat-flowers.jpg"),
    landscapeImageAlt: "Small white buckwheat flowers on branching stems with green leaves",
    honeyMacroUrl: publicAsset("/images/honey/photo-1587049352851-8d4e89133924.jpg"),
    honeyMacroAlt: "Glass jar holding dark bronze-amber honey catching side light",
    pairingImageUrl: publicAsset("/images/honey/photo-1644708589042-e2a3dad98602.jpg"),
    pairingImageAlt: "Rustic table spread with dark crusty bread, cheeses, and nuts",
    profileLabel: "Buckwheat · Varietal field guide",
    flowerType: "buckwheat",
    floralSource: "Common buckwheat",
    botanicalName: "Fagopyrum esculentum",
    originRegion: "Minnesota, United States",
    originStory:
      "Minnesota beekeepers produce a dark, assertive honey from buckwheat nectar. Its pale flowers are a useful surprise: flower color does not predict the color of the honey.",
    floralDescription:
      "Clusters of small white to pink flowers sit on branching stems. Buckwheat belongs to the knotweed family; despite its name, it is not a grass like wheat.",
    crystallizationNote:
      "Buckwheat honey can be liquid, partly crystallized or fully crystallized. Storage temperature and the harvest affect its texture.",
    profileNote:
      "A real floral variety known for a bold character. The growing region is an example, rather than an individual jar’s provenance.",
    colorPosition: 85,
    sources: [
      {
        label: "Ames Farm · Minnesota buckwheat honey",
        url: "https://www.amesfarm.com/collections/minnesota-honey/products/raw-buckwheat-honey",
      },
      {
        label: "NC State Extension · Buckwheat botany",
        url: "https://plants.ces.ncsu.edu/plants/fagopyrum-esculentum/",
      },
      {
        label: "HonestBee · How floral nectar shapes honey",
        url: "https://honestbeeltd.com/faqs/how-do-the-type-of-flowers-affect-honey",
      },
      {
        label: "National Honey Board · Sensory panel study",
        url: "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf",
      },
    ],
    flightWaypoints: [
      {
        id: "flight-hive-exit",
        stepNumber: 1,
        title: "Leave the Colony",
        distanceLabel: "Start · Colony entrance",
        x: 130,
        y: 235,
        caption: "A foraging worker leaves the colony to collect nectar from flowering plants.",
        ecologicalNote: "A teaching route, rather than a tracked flight.",
        imageUrl: publicAsset("/images/honey/photo-1777306086149-48c4e11e28ee.jpg"),
        imageAlt: "Hexagonal honeycomb cells filled with glistening pale golden honey",
      },
      {
        id: "flight-first-patch",
        stepNumber: 2,
        title: "Visit the Flowering Plants",
        distanceLabel: "Flower visits · Nectar gathering",
        x: 345,
        y: 115,
        caption:
          "At common buckwheat, the forager gathers nectar and carries it in its nectar crop.",
        ecologicalNote: "The nectar source helps shape the honey’s character.",
        imageUrl: publicAsset("/images/botanical/buckwheat-flowers.jpg"),
        imageAlt: "Small white buckwheat flowers on branching stems with green leaves",
      },
      {
        id: "flight-second-patch",
        stepNumber: 3,
        title: "Carry Nectar Home",
        distanceLabel: "Return · Nectar transfer",
        x: 615,
        y: 165,
        caption:
          "Returning foragers transfer nectar to workers in the colony. Pollen carried on the bee’s body is a separate resource from nectar.",
        ecologicalNote: "Nectar becomes honey; pollen provides food for the colony.",
        imageUrl: publicAsset("/images/honey/photo-1600752384899-7d3dcbb2428c.jpg"),
        imageAlt: "Honeybee dusted with pollen grains perched on a violet blossom",
      },
      {
        id: "flight-return-comb",
        stepNumber: 4,
        title: "Ripen in Wax Comb",
        distanceLabel: "Wax cells · Ripening and capping",
        x: 390,
        y: 285,
        caption:
          "Workers add enzymes and remove water from nectar. Ripe honey is stored in wax cells and covered with wax caps.",
        ecologicalNote: "General honey-making process · University of Delaware Apiary.",
        imageUrl: publicAsset("/images/honey/photo-1773957949187-c7e9b989bcbf.jpg"),
        imageAlt: "Cut comb glistening with thick ripened golden honey",
      },
    ],
    nectarSources: [
      {
        commonName: "Common buckwheat",
        botanicalName: "Fagopyrum esculentum",
      },
    ],
    originMixNote:
      "Buckwheat gives this variety its characteristic story, but the name does not rule out other nectar sources. A particular harvest needs its own floral evidence.",
    sensoryFacets: [
      {
        id: "sight",
        label: "Color",
        headline: "Deep amber-brown",
        descriptors: ["Dark appearance", "Deep amber", "Brown tones"],
        caption:
          "Buckwheat producers describe a dark honey. Use this as a visual starting point, then assess a physical sample for a Pfund reading.",
        sourceLabel: "Ames Farm · Buckwheat color and texture",
        sourceUrl:
          "https://www.amesfarm.com/collections/minnesota-honey/products/raw-buckwheat-honey",
      },
      {
        id: "aroma",
        label: "Aroma",
        headline: "Earthy, assertive and sometimes pungent",
        descriptors: ["Earthy", "Pungent", "Malty impression"],
        caption:
          "A National Honey Board panel found strong, sometimes barn-like or pungent aromas in its buckwheat samples. These are descriptive observations whose intensity varies by harvest.",
        sourceLabel: "National Honey Board · Sensory panel study",
        sourceUrl: "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf",
      },
      {
        id: "palate",
        label: "Taste / flavor",
        headline: "Molasses and malt, with earthy depth",
        descriptors: ["Molasses-like", "Malty", "Earthy"],
        caption:
          "Ames Farm describes malty, earthy notes with a molasses-like character. Notice sweetness on the tongue, then the aromas released as you breathe out through your nose.",
        sourceLabel: "Ames Farm · Buckwheat flavor profile",
        sourceUrl:
          "https://www.amesfarm.com/collections/minnesota-honey/products/raw-buckwheat-honey",
      },
      {
        id: "texture",
        label: "Texture / mouthfeel",
        headline: "Full-bodied, with a changing crystal state",
        descriptors: ["Coating", "Liquid or crystallized", "Check grain size"],
        caption:
          "Ames Farm notes that buckwheat honey can arrive liquid, partly crystallized or fully crystallized. Judge thickness, smoothness and grain as separate sensations.",
        sourceLabel: "Ames Farm · Buckwheat color and texture",
        sourceUrl:
          "https://www.amesfarm.com/collections/minnesota-honey/products/raw-buckwheat-honey",
      },
      {
        id: "finish",
        label: "Finish / aftertaste",
        headline: "Lingering malt and molasses",
        descriptors: ["Molasses / brown sugar", "Persistent flavor"],
        caption:
          "Sensory-panel notes describe a molasses-like or brown-sugar aftertaste with lingering flavor. After swallowing, observe which notes remain and how long they persist.",
        sourceLabel: "National Honey Board · Sensory panel study",
        sourceUrl: "https://www.ccbee.org/BeekeepingInsights/2023/SensoryAttributesOfHoney.pdf",
      },
    ],
    flavorFamilies: ["Herbaceous", "Caramel", "Earthy"],
    illustratedBodyLevel: 4,
  },
];

export const HONEY_CATALOG: HoneySpecimen[] = [
  ...ORIGINAL_HONEY_PROFILES.map(enrichHoneySensory),
  ...FLORIDA_HONEY_PROFILES,
];
