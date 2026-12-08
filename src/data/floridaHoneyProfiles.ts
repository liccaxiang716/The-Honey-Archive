import { publicAsset } from "../lib/publicAsset";
import type { FlightWaypoint, HoneySpecimen } from "./honeySpecimens";

const HANI = "https://hanihoneycompany.com";
const TASTING = "https://cambp.ucdavis.edu/knowledge-base/honey-tasting";
const PALMETTO_BOTANY =
  "https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/palms-and-cycads/saw-palmetto/";

function nectarJourney(imageUrl: string, imageAlt: string, flowers: string): FlightWaypoint[] {
  return [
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
      imageAlt: "Hexagonal honeycomb cells filled with golden honey",
    },
    {
      id: "flight-first-patch",
      stepNumber: 2,
      title: "Visit the Flowering Plants",
      distanceLabel: "Flower visits · Nectar gathering",
      x: 345,
      y: 115,
      caption: `The forager visits ${flowers}, gathering nectar in its nectar crop.`,
      ecologicalNote: "The nectar sources help shape the honey’s character.",
      imageUrl,
      imageAlt,
    },
    {
      id: "flight-second-patch",
      stepNumber: 3,
      title: "Carry Nectar Home",
      distanceLabel: "Return · Nectar transfer",
      x: 615,
      y: 165,
      caption:
        "Foragers transfer nectar to workers in the colony. Pollen on a bee’s body is a separate resource from nectar.",
      ecologicalNote: "Nectar becomes honey; pollen provides food for the colony.",
      imageUrl: publicAsset("/images/honey/photo-1600752384899-7d3dcbb2428c.jpg"),
      imageAlt: "A honeybee carrying pollen on a flower; a general foraging reference",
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
      imageAlt: "Cut honeycomb glistening with ripened honey",
    },
  ];
}

const palmettoImage = publicAsset("/images/botanical/saw-palmetto.svg");
const palmettoAlt =
  "Botanical illustration of saw palmetto: a fan-shaped leaf and branched sprays of small cream flowers";
const wildflowerImage = publicAsset("/images/botanical/florida-flowers.svg");
const wildflowerAlt =
  "Teaching illustration of orange blossom and saw palmetto flowers, two possible contributors to Florida wildflower honey";

export const FLORIDA_HONEY_PROFILES: HoneySpecimen[] = [
  {
    id: "saw-palmetto-04",
    archiveCode: "ARC-04",
    monogram: "SP",
    referenceSubline: "VARIETY 04",
    name: "Saw Palmetto Honey",
    shortLandscapeTitle: "South Florida Palmetto",
    subtitle: "Saw palmetto · Serenoa repens",
    storyType: "profile",
    seasonWindow: "Late spring · South Florida",
    habitatSummary: "Native saw palmetto in Florida scrub and flatwoods.",
    colorName: "Golden to Amber",
    colorHex: "#AC712F",
    colorSecondaryHex: "#DDA354",
    colorShadowHex: "#6F441D",
    viscosityLabel: "Smooth; State Varies",
    illustratedBodyLevel: 3,
    colorPosition: 58,
    jarShape: "apothecary",
    shelfPosition: "center",
    filterTags: ["bold"],
    teaserTags: ["Caramel", "Malt", "Spice"],
    aromaSummary: ["Medium intensity", "Notice the warm notes"],
    flavorSummary: ["Caramel-like", "Malty", "Spicy"],
    pairingHeadline: "Coffee, Yogurt & Toast",
    pairingSummary:
      "Try a small drizzle over plain yogurt or toast, or stir a little into coffee. Compare the honey alone with the same honey in a bite or sip.",
    landscapeImageUrl: palmettoImage,
    landscapeImageAlt: palmettoAlt,
    honeyMacroUrl: publicAsset("/images/honey/photo-1558642452-9d2a7deb7f62.jpg"),
    honeyMacroAlt: "Amber honey with cut wax comb; an illustrative honey photograph",
    pairingImageUrl: publicAsset("/images/honey/photo-1789676062016-fefd691a4c88.jpg"),
    pairingImageAlt: "Rustic table with sliced pear, fig, cultured butter, and country bread",
    profileLabel: "Saw palmetto · Regional variety guide",
    flowerType: "palmetto",
    floralSource: "Saw palmetto blossoms",
    botanicalName: "Serenoa repens",
    originRegion: "South Florida, United States",
    originStory:
      "Saw palmetto’s branching sprays of small cream flowers offer a late-spring nectar flow in South Florida. Hani Honey Company documents a regional producer example with caramel-like, malty and spicy tasting notes.",
    floralDescription:
      "Serenoa repens is a native palm with fan-shaped fronds. Its long, branching flower stalks carry many small yellow-white flowers that attract bees.",
    crystallizationNote:
      "Natural crystallization can change the feel. Observe whether your sample is liquid, partly crystallized or set, and record its serving temperature.",
    profileNote:
      "A real Florida floral honey. The published producer example describes a variety; our illustrated jar has no individually traced harvest record.",
    nectarSources: [{ commonName: "Saw palmetto", botanicalName: "Serenoa repens" }],
    originMixNote:
      "The name highlights saw palmetto as the characteristic nectar source. Other plants blooming nearby may contribute; a named floral honey does not establish an exclusive flower list or percentages.",
    sources: [
      {
        label: "Hani Honey · South Florida saw palmetto",
        url: `${HANI}/product/saw-palmetto-honey/`,
      },
      { label: "UF/IFAS · Saw palmetto flowers and habitat", url: PALMETTO_BOTANY },
      {
        label: "Bee & Me · Broader saw palmetto texture reference",
        url: "https://beeandmehoney.com/products/saw-palmetto-honey",
      },
      {
        label: "Blizzful Buzz · Florida palmetto finish reference",
        url: "https://blizzfulbuzz.com/products/12oz-round-jar-florida-palmetto-honey",
      },
      { label: "UC Davis · Observe aroma, mouthfeel and aftertaste", url: TASTING },
    ],
    flightWaypoints: nectarJourney(palmettoImage, palmettoAlt, "small saw palmetto flowers"),
    sensoryFacets: [
      {
        id: "sight",
        label: "Color",
        headline: "Gold through amber",
        descriptors: ["Golden", "Amber", "Harvest-dependent"],
        caption:
          "Florida producer descriptions vary from golden to darker amber. Hani describes medium color intensity. Compare the physical sample with the Pfund guide; the illustrated jar has no measured reading.",
        sourceLabel: "Hani Honey · Florida producer reference",
        sourceUrl: `${HANI}/product/saw-palmetto-honey/`,
      },
      {
        id: "aroma",
        label: "Aroma",
        headline: "Pause over a moderately aromatic spoonful",
        descriptors: ["Medium intensity", "Smell before tasting"],
        caption:
          "Hani reports medium aroma intensity. Smell first and write down your own impressions; its caramel, malt and spice descriptors are published tasting notes, not a separate measured aroma analysis.",
        sourceLabel: "Hani Honey · Florida producer reference",
        sourceUrl: `${HANI}/product/saw-palmetto-honey/`,
      },
      {
        id: "palate",
        label: "Taste / flavor",
        headline: "Caramel, malt and a hint of spice",
        descriptors: ["Caramel-like", "Malty", "Spicy", "Moderately sweet"],
        caption:
          "Hani’s South Florida example describes caramel and malt impressions, spice and moderate sweetness. These are flavor comparisons, without added caramel or spices.",
        sourceLabel: "Hani Honey · Florida producer reference",
        sourceUrl: `${HANI}/product/saw-palmetto-honey/`,
      },
      {
        id: "texture",
        label: "Texture / mouthfeel",
        headline: "Smooth, with a richer coating",
        descriptors: ["Smooth", "Rich coating", "State-dependent"],
        caption:
          "A broader saw palmetto producer reference describes a smooth, rich texture. This is a variety prompt, without a measured mouthfeel record for Hani’s example. Temperature and crystals change the sensation.",
        sourceLabel: "Bee & Me · Broader variety reference",
        sourceUrl: "https://beeandmehoney.com/products/saw-palmetto-honey",
      },
      {
        id: "finish",
        label: "Finish / aftertaste",
        headline: "Follow the mellow ending",
        descriptors: ["Smooth finish", "Notice what lingers"],
        caption:
          "Another Florida producer describes a smooth finish. Notice whether the warm tasting impressions linger in your own spoonful; duration and aftertaste have not been measured for this illustrated jar.",
        sourceLabel: "Blizzful Buzz · Florida variety reference",
        sourceUrl: "https://blizzfulbuzz.com/products/12oz-round-jar-florida-palmetto-honey",
      },
    ],
    flavorFamilies: ["Caramelized", "Spicy"],
  },
  {
    id: "florida-wildflower-05",
    archiveCode: "ARC-05",
    monogram: "WF",
    referenceSubline: "VARIETY 05",
    name: "Florida Wildflower Honey",
    shortLandscapeTitle: "South Florida in Bloom",
    subtitle: "Multifloral · Seasonal nectar sources",
    storyType: "profile",
    seasonWindow: "Seasonal nectar flows · South Florida",
    habitatSummary:
      "A changing mix of flowering trees, palms and other plants near South Florida apiaries.",
    colorName: "Light to Medium Amber",
    colorHex: "#C28C37",
    colorSecondaryHex: "#EBC36B",
    colorShadowHex: "#885722",
    viscosityLabel: "Varies with Nectar & Crystals",
    illustratedBodyLevel: 3,
    colorPosition: 47,
    jarShape: "cylinder",
    shelfPosition: "right",
    filterTags: ["mild", "floral", "fruity"],
    teaserTags: ["Multifloral", "Seasonal", "Changing"],
    aromaSummary: ["Harvest-dependent", "Explore each season"],
    flavorSummary: ["Floral or fruity", "Malty or spicy", "Season-dependent"],
    pairingHeadline: "Fresh Fruit & Plain Yogurt",
    pairingSummary:
      "Begin with plain yogurt and a little seasonal fruit. Taste the honey alone, then add a drizzle and notice which flavors become easier to name.",
    landscapeImageUrl: wildflowerImage,
    landscapeImageAlt: wildflowerAlt,
    honeyMacroUrl: publicAsset("/images/honey/photo-1558642452-9d2a7deb7f62.jpg"),
    honeyMacroAlt: "Amber honey and cut wax comb; an illustrative honey photograph",
    pairingImageUrl: publicAsset("/images/honey/photo-1789676062016-fefd691a4c88.jpg"),
    pairingImageAlt:
      "Rustic table with sliced pear, fig, cultured butter, and country bread; a serving illustration",
    profileLabel: "Florida wildflower · Regional multifloral guide",
    flowerType: "mixed",
    floralSource: "A seasonal mix of Florida flowers",
    botanicalName: "Multiple botanical sources",
    originRegion: "South Florida, United States",
    originStory:
      "Hani Honey Company produces seasonal multifloral honey from South Florida apiaries. Its beekeeper describes possible contributions from citrus, saw palmetto, mangrove, Brazilian pepper and other local plants; the mix follows the flowers available to the bees.",
    floralDescription:
      "Wildflower is a multifloral honey category, with several nectar sources instead of one botanical species. The illustration shows citrus and saw palmetto as two regional examples, without assigning a recipe to a particular jar.",
    crystallizationNote:
      "Different nectar mixtures crystallize differently. Observe the state and serving temperature of your own sample before describing its flow or mouthfeel.",
    profileNote:
      "A real regional multifloral honey category. Its flower list and sensory character change between apiaries, seasons and harvests.",
    nectarSources: [
      { commonName: "Citrus blossoms · possible contributor", botanicalName: "Citrus spp." },
      { commonName: "Saw palmetto · possible contributor", botanicalName: "Serenoa repens" },
      {
        commonName: "Mangrove · species unspecified by the producer",
        botanicalName: "Mangrove sources",
      },
      {
        commonName: "Brazilian pepper · possible contributor",
        botanicalName: "Schinus terebinthifolia",
      },
    ],
    originMixNote:
      "This is multifloral honey: several plants contribute without a single source defining the whole profile. The producer’s list gives regional examples, not a complete flower inventory or verified proportions for every harvest.",
    sources: [
      {
        label: "Hani Honey · South Florida seasonal wildflower",
        url: `${HANI}/product/wildflower-hani/`,
      },
      {
        label: "Hani’s beekeepers · Apiaries and possible nectar contributors",
        url: `${HANI}/about-us/`,
      },
      {
        label: "UF/IFAS · Florida honey bee plants",
        url: "https://ask.ifas.ufl.edu/publication/IN1223",
      },
      { label: "UC Davis · Observe aroma, mouthfeel and aftertaste", url: TASTING },
    ],
    flightWaypoints: nectarJourney(
      wildflowerImage,
      wildflowerAlt,
      "the different flowers available around the colony",
    ),
    sensoryFacets: [
      {
        id: "sight",
        label: "Color",
        headline: "Light to medium amber",
        descriptors: ["Light amber", "Medium amber", "Season-dependent"],
        caption:
          "Hani’s South Florida wildflower reference describes a light-to-medium amber range. This is a producer description, without a numeric Pfund reading for the illustrated jar.",
        sourceLabel: "Hani Honey · Florida multifloral reference",
        sourceUrl: `${HANI}/product/wildflower-hani/`,
      },
      {
        id: "aroma",
        label: "Aroma",
        headline: "A new bouquet with each harvest",
        descriptors: ["Variable", "Smell before tasting"],
        caption:
          "The source does not give a separate aroma record. Use the UC Davis tasting method: warm a small covered sample gently in your hands, uncover it and describe the aromas you actually notice.",
        sourceLabel: "UC Davis · Aroma observation method",
        sourceUrl: TASTING,
      },
      {
        id: "palate",
        label: "Taste / flavor",
        headline: "A seasonal balance of flowers, fruit and warm notes",
        descriptors: ["Floral", "Fruity", "Malty", "Spicy", "Candy-like"],
        caption:
          "Hani lists these as possible flavor variations in its seasonal wildflower honey. They are alternatives across harvests, not a promise that every note appears together in one jar.",
        sourceLabel: "Hani Honey · Florida multifloral reference",
        sourceUrl: `${HANI}/product/wildflower-hani/`,
      },
      {
        id: "texture",
        label: "Texture / mouthfeel",
        headline: "Let the actual spoonful tell you",
        descriptors: ["Observe coating", "Check for crystals", "Record temperature"],
        caption:
          "There is no published batch mouthfeel measurement in this regional reference. Notice whether your sample feels fluid, coating, finely crystallized or grainy, and record its temperature and state.",
        sourceLabel: "UC Davis · Mouthfeel observation method",
        sourceUrl: TASTING,
      },
      {
        id: "finish",
        label: "Finish / aftertaste",
        headline: "Stay with the flavors that remain",
        descriptors: ["Observe aftertaste", "Notice persistence"],
        caption:
          "A fixed aftertaste cannot be assigned to every wildflower harvest. After swallowing, note what remains and how long it lasts; keep that observation with the actual sample’s harvest details.",
        sourceLabel: "UC Davis · Aftertaste observation method",
        sourceUrl: TASTING,
      },
    ],
    flavorFamilies: ["Floral", "Fruity", "Caramelized", "Spicy"],
  },
];
