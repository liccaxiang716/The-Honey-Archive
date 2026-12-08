import { HONEY_CATALOG, type HoneySpecimen } from "./honeySpecimens";

export interface HoneyCollection {
  id: string;
  code: string;
  name: string;
  region: string;
  title: string;
  introduction: string;
  presentation?: "catalog" | "regional";
  entries: {
    specimenId: string;
    reference?: NonNullable<HoneySpecimen["regionalReference"]>;
  }[];
}

export const HONEY_COLLECTIONS: HoneyCollection[] = [
  {
    id: "original",
    code: "ARC",
    name: "Floral Varieties",
    region: "New Zealand · Florida · Minnesota",
    title: "Open a jar. Follow a thread.",
    introduction:
      "Explore mild white clover, fragrant orange blossom and bold buckwheat. Open any jar to follow its flowers, sensory notes and pairing story.",
    presentation: "catalog",
    entries: [
      { specimenId: "white-clover-01" },
      { specimenId: "orange-blossom-02" },
      { specimenId: "buckwheat-03" },
    ],
  },
  {
    id: "florida",
    code: "FL",
    name: "Florida",
    region: "Central & South Florida, USA",
    title: "A first chapter in Florida.",
    introduction:
      "Three jars, one region. Explore orange blossom, saw palmetto and seasonal wildflower honey through Florida’s flowers and five ways to notice a spoonful.",
    entries: [
      {
        specimenId: "orange-blossom-02",
        reference: {
          title: "Hani Honey Company · Orange Blossom Honey",
          url: "https://hanihoneycompany.com/product/orangeblossom/",
          region: "Central / South Florida",
          reportedHarvest: "March 2022 · producer’s published example",
          note: "This source documents a Florida producer example. Our story is a regional variety guide; its illustrated jar is not a traced harvest lot. The sensory notes draw on the published references listed in each section.",
        },
      },
      {
        specimenId: "saw-palmetto-04",
        reference: {
          title: "Hani Honey Company · Saw Palmetto Honey",
          url: "https://hanihoneycompany.com/product/saw-palmetto-honey/",
          region: "South Florida, US",
          reportedHarvest: "May 2020 · producer’s published example",
          note: "This source documents a South Florida producer example. Our story is a regional variety guide; its illustrated jar is not a traced harvest lot. Broader texture and finish references are identified in the sensory notes.",
        },
      },
      {
        specimenId: "florida-wildflower-05",
        reference: {
          title: "Hani Honey Company · Seasonal Wildflower Honey",
          url: "https://hanihoneycompany.com/product/wildflower-hani/",
          region: "South Florida, US",
          note: "This source documents seasonal multifloral honey from South Florida. Our illustrated jar is not a traced harvest lot. Possible floral contributors are examples; aroma, mouthfeel and finish include prompts to record your own sample where the producer gives no separate measurement.",
        },
      },
    ],
  },
  {
    id: "new-zealand",
    code: "NZ",
    name: "New Zealand",
    region: "New Zealand pastures",
    title: "A first chapter in New Zealand.",
    introduction:
      "Begin in flowering pastures with white clover honey. Follow a clover head, a foraging bee, and the textures of liquid and fine-creamed honey.",
    entries: [
      {
        specimenId: "white-clover-01",
        reference: {
          title: "Airborne Honey · New Zealand Clover",
          url: "https://www.airborne.co.nz/pages/clover",
          region: "New Zealand pastures",
          note: "This source documents New Zealand clover production and typical seasonal and color ranges. Our story is a regional variety guide; its illustrated jar is not a traced harvest lot. The sensory notes draw on the published references listed in each section.",
        },
      },
    ],
  },
];

export function getCollectionSpecimens(collection: HoneyCollection): HoneySpecimen[] {
  if (!collection.entries.length)
    throw new Error("A collection needs at least one sourced honey profile.");
  return collection.entries.map((entry, index) => {
    const specimen = HONEY_CATALOG.find((item) => item.id === entry.specimenId);
    if (!specimen) throw new Error(`Unknown honey profile: ${entry.specimenId}`);
    if (collection.presentation === "catalog") return specimen;
    const shelfPosition =
      collection.entries.length === 1
        ? "center"
        : index === 0
          ? "left"
          : index === collection.entries.length - 1
            ? "right"
            : "center";
    return {
      ...specimen,
      archiveCode: `${collection.code}-${String(index + 1).padStart(2, "0")}`,
      referenceSubline: collection.name.toUpperCase(),
      profileLabel: `${collection.name} · Regional variety guide`,
      shelfPosition,
      regionalReference: entry.reference,
    };
  });
}

export const ACTIVE_COLLECTION = HONEY_COLLECTIONS.find(
  (collection) => collection.id === "original",
)!;
export const HONEY_SPECIMENS = getCollectionSpecimens(ACTIVE_COLLECTION);
