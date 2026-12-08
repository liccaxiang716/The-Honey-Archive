import { publicAsset } from "../lib/publicAsset";
export interface HoneyJarPhoto {
  id: "white-clover" | "orange-blossom" | "buckwheat";
  specimenId: string;
  label: string;
  title: string;
  imageUrl: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: string;
  sourceUrl: string;
  license?: { label: string; url: string };
  fileNote: string;
}

export const HONEY_JAR_PHOTOS: HoneyJarPhoto[] = [
  {
    id: "white-clover",
    specimenId: "white-clover-01",
    label: "White clover",
    title: "White clover, softly creamed.",
    imageUrl: publicAsset("/images/jars/white-clover-honey-jar.jpg"),
    alt: "Marsh’s pale creamed white clover honey in a rounded glass jar with a gold lid and a blue-and-white tied tag",
    width: 1200,
    height: 1200,
    caption: "Marsh’s creamed white clover honey in a 450 g jar, from Central Otago, New Zealand.",
    credit: "Marsh’s Honey",
    sourceUrl: "https://shop.marshshoney.co.nz/product/creamed-clover-honey-glass-jar-450g/",
    fileNote:
      "Producer’s product photograph, shown as supplied. Image rights remain with Marsh’s Honey.",
  },
  {
    id: "orange-blossom",
    specimenId: "orange-blossom-02",
    label: "Orange blossom",
    title: "Orange blossom, golden in glass.",
    imageUrl: publicAsset("/images/jars/orange-blossom-honey-jar.jpg"),
    alt: "Hani Honey Company’s golden honey in a glass jar with a white lid and a label reading Orange Blossom",
    width: 1200,
    height: 1200,
    caption:
      "Hani’s orange blossom honey in a labeled glass jar. The producer identifies Central/South Florida as its source region.",
    credit: "Hani Honey Company",
    sourceUrl: "https://hanihoneycompany.com/product/orangeblossom/",
    fileNote:
      "Producer’s product photograph, shown as supplied. Image rights remain with Hani Honey Company.",
  },
  {
    id: "buckwheat",
    specimenId: "buckwheat-03",
    label: "Buckwheat",
    title: "Buckwheat, spoon and jar.",
    imageUrl: publicAsset("/images/jars/buckwheat-honey-jar.jpg"),
    alt: "A spoon lifting a thick ribbon of buckwheat honey above an open glass jar",
    width: 1914,
    height: 1437,
    caption:
      "Buckwheat honey photographed by Maja Dumat. The sample’s apiary and harvest location are unspecified.",
    credit: "Maja Dumat / blumenbiene",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Buchweizenhonig.jpg",
    license: { label: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
    fileNote: "Original photograph, displayed without cropping.",
  },
];
