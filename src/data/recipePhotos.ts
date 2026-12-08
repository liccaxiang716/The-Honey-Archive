import { publicAsset } from "../lib/publicAsset";
export interface RecipePhoto {
  id: string;
  imageUrl: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  servingStyleId: string;
  objectPosition?: string;
}

interface RecipePhotoSet {
  default: RecipePhoto;
  variations?: Record<string, RecipePhoto>;
}

// Real photographs of the named dish and ingredients. These are credited serving
// examples, not photographs of an Archive harvest or a tested Archive recipe.
const RECIPE_PHOTOS: Record<string, RecipePhotoSet> = {
  "clover-fruit-toast": {
    default: {
      id: "pear-ricotta-toast",
      imageUrl: publicAsset("/images/recipes/clover-fruit-toast.jpg"),
      width: 1280,
      height: 720,
      alt: "Pear slices on ricotta toast, drizzled with honey and scattered with sliced almonds.",
      caption: "Ricotta, pear & toasted almonds.",
      credit: "Alex Lau · Bon Appétit",
      sourceUrl: "https://www.bonappetit.com/recipe/ricotta-toast-pears-honey",
      servingStyleId: "fresh",
      objectPosition: "55% 50%",
    },
    variations: {
      peach: {
        id: "warm-peach-ricotta-toast",
        imageUrl: publicAsset("/images/recipes/clover-peach-toast.jpg"),
        width: 1200,
        height: 1040,
        alt: "Warm peach pieces and thyme over ricotta on sourdough toast.",
        caption: "Warm peaches, ricotta & thyme on sourdough.",
        credit: "Riverford Organic Farmers",
        sourceUrl: "https://www.riverford.co.uk/recipes/honey-thyme-peaches",
        servingStyleId: "peach",
        objectPosition: "50% 65%",
      },
    },
  },
  "clover-yogurt-pots": {
    default: {
      id: "berry-yogurt-parfait",
      imageUrl: publicAsset("/images/recipes/clover-yogurt-pots.jpg"),
      width: 1200,
      height: 1200,
      alt: "A clear glass layered with yogurt, strawberries, blueberries and granola.",
      caption: "Layered yogurt, mixed berries & granola.",
      credit: "Simply Home Cooked",
      sourceUrl: "https://simplyhomecooked.com/greek-yogurt-berry-parfait/",
      servingStyleId: "pot",
    },
    variations: {
      bowl: {
        id: "three-berry-yogurt-bowl",
        imageUrl: publicAsset("/images/recipes/clover-berry-bowl.webp"),
        width: 1200,
        height: 500,
        alt: "Greek yogurt in a wide bowl with strawberries, raspberries, blueberries, seeded granola and honey.",
        caption: "Greek yogurt, three berries & seeded granola in a breakfast bowl.",
        credit: "FAGE",
        sourceUrl: "https://usa.fage/recipes/greek-yogurt-recipes/mixed-berry-yogurt-bowl",
        servingStyleId: "bowl",
        objectPosition: "48% 50%",
      },
    },
  },
  "clover-honey-tea": {
    default: {
      id: "warm-chamomile-honey-tea",
      imageUrl: publicAsset("/images/recipes/clover-warm.jpg"),
      width: 683,
      height: 1024,
      alt: "A white cup of golden chamomile tea beside dried chamomile flowers and honey.",
      caption: "A warm chamomile & honey cup.",
      credit: "Courtney · Daily Tea Time",
      sourceUrl: "https://dailyteatime.com/chamomile-tea-with-honey-recipe/",
      servingStyleId: "warm",
      objectPosition: "50% 60%",
    },
    variations: {
      iced: {
        id: "iced-chamomile-lemon-tea",
        imageUrl: publicAsset("/images/recipes/clover-iced.jpg"),
        width: 1600,
        height: 700,
        alt: "Chilled chamomile and honey tea in a tall glass with lemon slices.",
        caption: "Chilled chamomile with lemon slices.",
        credit: "Blackberry Magazine",
        sourceUrl: "https://theblackberrymagazine.com/stories/chamomile-lemon-ice-tea",
        servingStyleId: "iced",
        objectPosition: "28% 50%",
      },
      rooibos: {
        id: "rooibos-lemon-mint-iced-tea",
        imageUrl: publicAsset("/images/recipes/clover-rooibos-iced.jpg"),
        width: 800,
        height: 800,
        alt: "Rooibos iced tea in a clear picnic bottle with ice, lemon pieces and fresh mint.",
        caption: "Rooibos, lemon & mint over ice, ready for a picnic.",
        credit: "Tick Tock Tea",
        sourceUrl: "https://ticktocktea.com/blogs/recipes/rooibos-iced-tea",
        servingStyleId: "rooibos",
        objectPosition: "65% 50%",
      },
    },
  },
  "orange-fruit-crostini": {
    default: {
      id: "fig-goat-cheese-crostini",
      imageUrl: publicAsset("/images/recipes/orange-fruit-crostini.jpg"),
      width: 1000,
      height: 667,
      alt: "Crostini topped with goat cheese, fresh fig slices and a drizzle of honey.",
      caption: "Fresh figs, goat cheese & honey.",
      credit: "Fox and Briar",
      sourceUrl: "https://www.foxandbriar.com/fig-goat-cheese-crostini-honey/",
      servingStyleId: "fresh",
      objectPosition: "65% 60%",
    },
    variations: {
      pear: {
        id: "grilled-pear-brie-crostini",
        imageUrl: publicAsset("/images/recipes/orange-pear-brie.jpg"),
        width: 500,
        height: 750,
        alt: "Small baguette toasts with brie, grilled pear, honey and rosemary.",
        caption: "Warm pear & brie crostini with rosemary and honey.",
        credit: "Maria Lichty · Two Peas & Their Pod",
        sourceUrl:
          "https://www.twopeasandtheirpod.com/grilled-pear-brie-and-honey-crostini-recipe/",
        servingStyleId: "pear",
        objectPosition: "50% 67%",
      },
    },
  },
  "orange-citrus-bowl": {
    default: {
      id: "citrus-pistachio-yogurt",
      imageUrl: publicAsset("/images/recipes/orange-citrus-bowl.png"),
      width: 797,
      height: 999,
      alt: "A bowl of yogurt topped with orange and blood-orange pieces, pistachios, honey and mint.",
      caption: "Orange & blood orange, yogurt, pistachios & mint.",
      credit: "Mediterranean Savor",
      sourceUrl: "https://mediterraneansavor.com/citrus-fruit-yogurt-bowl/",
      servingStyleId: "bowl",
      objectPosition: "50% 55%",
    },
    variations: {
      parfait: {
        id: "blood-orange-granola-parfait",
        imageUrl: publicAsset("/images/recipes/orange-parfait.webp"),
        width: 1200,
        height: 1400,
        alt: "Glass dessert bowls layered with Greek yogurt, blood orange and granola.",
        caption: "Blood orange & granola layered with yogurt in glass bowls.",
        credit: "Sunkist Growers",
        sourceUrl: "https://sunkist.com/en-ca/recipes/blood-orange-parfait",
        servingStyleId: "parfait",
      },
    },
  },
  "orange-honey-tea": {
    default: {
      id: "iced-lemon-honey-tea",
      imageUrl: publicAsset("/images/recipes/orange-honey-tea.jpg"),
      width: 376,
      height: 376,
      alt: "Iced black tea in a glass mug with honey and lemon slices.",
      caption: "Black tea, honey, ice & lemon slices.",
      credit: "Hamilton Beach",
      sourceUrl: "https://hamiltonbeach.com/lemon-honey-iced-tea",
      servingStyleId: "iced",
    },
    variations: {
      warm: {
        id: "warm-lemon-honey-tea",
        imageUrl: publicAsset("/images/recipes/orange-warm.jpg"),
        width: 640,
        height: 427,
        alt: "A warm cup of black tea with honey and a lemon slice in a glass cup and saucer.",
        caption: "Warm black tea & honey with a lemon slice.",
        credit: "Aarthi · Yummy Tummy",
        sourceUrl: "https://www.yummytummyaarthi.com/lemon-honey-black-tea-recipe-lemon-tea/",
        servingStyleId: "warm",
      },
      green: {
        id: "warm-green-ginger-honey-tea",
        imageUrl: publicAsset("/images/recipes/orange-green-warm.jpg"),
        width: 1300,
        height: 1000,
        alt: "A warm glass cup of green tea with lemon, ginger and honey.",
        caption: "Warm green tea with ginger, lemon & honey.",
        credit: "Twinings",
        sourceUrl: "https://twinings.co.uk/blogs/recipes/green-tea-warmer",
        servingStyleId: "green",
      },
    },
  },
  "buckwheat-rye-toast": {
    default: {
      id: "pear-blue-cheese-rye",
      imageUrl: publicAsset("/images/recipes/buckwheat-rye-toast.jpg"),
      width: 768,
      height: 845,
      alt: "Rye toasts topped with blue cheese and pear, with honey, chopped pecans and thyme.",
      caption: "Pear & blue cheese on rye, with pecans, thyme & honey butter.",
      credit: "olive magazine",
      sourceUrl: "https://www.olivemagazine.com/recipes/vegetarian/pear-and-blue-cheese-toasts/",
      servingStyleId: "open",
    },
    variations: {
      apple: {
        id: "apple-cheddar-walnut-crostini",
        imageUrl: publicAsset("/images/recipes/buckwheat-apple-cheddar.jpg"),
        width: 1024,
        height: 1024,
        alt: "Small baguette toasts with melted cheddar, apple slices, walnuts, thyme and honey.",
        caption: "Small apple & cheddar toasts, with walnuts, thyme & honey.",
        credit: "Cabot Creamery",
        sourceUrl: "https://cabotcreamery.com/blogs/recipes/apple-cheddar-crostini",
        servingStyleId: "apple",
        objectPosition: "40% 55%",
      },
    },
  },
  "buckwheat-porridge": {
    default: {
      id: "pear-walnut-porridge",
      imageUrl: publicAsset("/images/recipes/buckwheat-porridge.jpg"),
      width: 614,
      height: 404,
      alt: "A bowl of creamy pear porridge topped with honey, chopped walnuts and cinnamon.",
      caption: "Soft pear porridge, walnuts, honey & cinnamon.",
      credit: "GoodtoKnow",
      sourceUrl: "https://www.goodto.com/recipes/creamy-porridge-with-honey-and-walnuts",
      servingStyleId: "soft",
    },
    variations: {
      apple: {
        id: "apple-almond-butter-porridge",
        imageUrl: publicAsset("/images/recipes/buckwheat-apple-porridge.jpg"),
        width: 1772,
        height: 1772,
        alt: "A bowl of oat porridge topped with warm apple pieces, walnuts, cinnamon and almond butter.",
        caption: "Warm apple, toasted walnuts & almond butter over porridge.",
        credit: "Katrina Lander · Cole & Mason",
        sourceUrl: "https://coleandmason.com/blogs/recipes/apple-walnut-an-cinnamon-porridge",
        servingStyleId: "apple",
        objectPosition: "48% 65%",
      },
    },
  },
  "buckwheat-mustard-salad": {
    default: {
      id: "garden-lentil-salad",
      imageUrl: publicAsset("/images/recipes/buckwheat-mustard-salad.jpg"),
      width: 1400,
      height: 1400,
      alt: "Lentil and cucumber salad with tomatoes, yellow pepper, red onion, parsley and feta.",
      caption: "Lentils, cucumber, tomatoes, pepper, red onion, feta & parsley.",
      credit: "Kristine’s Kitchen",
      sourceUrl: "https://kristineskitchenblog.com/lentil-salad/",
      servingStyleId: "salad",
    },
    variations: {
      chickpea: {
        id: "chickpea-olive-feta-salad",
        imageUrl: publicAsset("/images/recipes/buckwheat-chickpea-salad.jpg"),
        width: 1400,
        height: 1400,
        alt: "Chickpea salad with cucumber, cherry tomatoes, pepper, red onion, olives, feta and fresh herbs.",
        caption: "Chickpeas, cucumber, garden vegetables, olives, feta & herbs.",
        credit: "Kristine’s Kitchen",
        sourceUrl: "https://kristineskitchenblog.com/chickpea-salad/",
        servingStyleId: "chickpea",
      },
    },
  },
};

export const ALL_RECIPE_PHOTOS = Object.values(RECIPE_PHOTOS).flatMap((set) => [
  set.default,
  ...Object.values(set.variations ?? {}),
]);

export function getRecipePhoto(recipeId: string, variationId?: string): RecipePhoto | undefined {
  const set = RECIPE_PHOTOS[recipeId];
  if (!set) return undefined;
  if (!variationId || variationId === set.default.servingStyleId) return set.default;
  return set.variations?.[variationId];
}
