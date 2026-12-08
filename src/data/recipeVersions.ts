import type { HoneyRecipe, RecipeIngredient } from "./honeyRecipes";
import { getRecipePhoto, type RecipePhoto } from "./recipePhotos";

export interface HoneyRecipeVersion {
  id: string;
  label: string;
  servingStyle: string;
  description: string;
  ingredients: RecipeIngredient[];
  steps: HoneyRecipe["steps"];
  photo: RecipePhoto;
  timeMinutes: number;
  extraTime?: string;
}

interface VersionDefinition {
  id: string;
  label: string;
  servingStyle: string;
  description: string;
  ingredientIds: string[];
  overrides?: Record<string, Partial<RecipeIngredient>>;
  additions?: RecipeIngredient[];
  steps: HoneyRecipe["steps"];
  timeMinutes?: number;
  extraTime?: string;
}

const ingredient = (id: string, name: string, amount: number, unit: string): RecipeIngredient => ({
  id,
  name,
  amount,
  unit,
});
const step = (title: string, instruction: string) => ({ title, instruction });

// Each choice is a complete photographed combination. There are no independent
// swaps that could leave the photograph showing a different ingredient or plate.
const VERSIONS: Record<string, VersionDefinition[]> = {
  "clover-fruit-toast": [
    {
      id: "fresh",
      label: "Pear & ricotta",
      servingStyle: "Fresh toast",
      description: "Cool ricotta, thin pear slices and toasted almonds on crisp wholemeal bread.",
      ingredientIds: ["bread", "spread", "fruit", "honey", "almonds", "zest", "salt"],
      overrides: {
        bread: { name: "Wholemeal bread" },
        zest: { name: "Finely grated orange zest" },
      },
      steps: [
        step(
          "Toast the bread",
          "Toast the wholemeal slices until crisp and let them cool for a minute.",
        ),
        step(
          "Prepare the toppings",
          "Core and thinly slice the pear. Stir the ricotta with the orange zest and a small pinch of salt.",
        ),
        step(
          "Layer the toast",
          "Spread the ricotta over the toast and arrange the pear slices on top.",
        ),
        step(
          "Finish lightly",
          "Drizzle with the measured honey and scatter over the toasted almonds. Serve while the bread is crisp.",
        ),
      ],
    },
    {
      id: "peach",
      label: "Peach & thyme",
      servingStyle: "Warm fruit toast",
      description:
        "Warm peach pieces over ricotta and sourdough, with orange juice and a little thyme.",
      ingredientIds: ["bread", "spread", "fruit", "honey"],
      overrides: { fruit: { name: "Ripe peach" } },
      additions: [
        ingredient("orange-juice", "Orange juice", 1, "tbsp"),
        ingredient("thyme", "Fresh thyme leaves", 1, "tsp"),
      ],
      steps: [
        step("Prepare the peaches", "Remove the stones and cut the peaches into bite-size pieces."),
        step(
          "Warm the fruit",
          "Put the peach, orange juice and thyme in a small pan. Cook gently for 3–4 minutes until juicy and just softened, then stir in the honey.",
        ),
        step(
          "Toast and spread",
          "Toast the sourdough and spread the ricotta over the warm slices.",
        ),
        step(
          "Spoon over the peaches",
          "Divide the warm fruit and its juices over the toast and serve straight away.",
        ),
      ],
    },
  ],
  "clover-yogurt-pots": [
    {
      id: "pot",
      label: "Berry dessert pots",
      servingStyle: "Layered glasses",
      description:
        "Strawberries, blueberries and granola layered with honey-sweetened yogurt in clear glasses.",
      ingredientIds: ["yogurt", "berries", "crunch", "honey"],
      steps: [
        step("Prepare the berries", "Rinse and dry the berries. Hull and slice the strawberries."),
        step("Sweeten the yogurt", "Stir half the measured honey into the plain yogurt."),
        step(
          "Build the layers",
          "Alternate yogurt, mixed berries and granola in small clear glasses.",
        ),
        step(
          "Finish at the table",
          "Drizzle the remaining honey over the pots and serve before the granola softens.",
        ),
      ],
    },
    {
      id: "bowl",
      label: "Three-berry bowl",
      servingStyle: "Breakfast bowl",
      description:
        "A wide bowl of Greek yogurt with strawberries, raspberries, blueberries and seeded granola.",
      ingredientIds: ["yogurt", "berries", "crunch", "honey"],
      overrides: {
        yogurt: { name: "Plain Greek yogurt" },
        berries: { name: "Strawberries, raspberries & blueberries" },
        crunch: { name: "Seeded granola" },
      },
      steps: [
        step(
          "Prepare three berries",
          "Rinse and dry the strawberries, raspberries and blueberries. Slice the strawberries.",
        ),
        step("Fill the bowls", "Divide the Greek yogurt between wide, shallow breakfast bowls."),
        step(
          "Arrange the fruit",
          "Spoon the three berries over the yogurt and scatter with seeded granola.",
        ),
        step("Add the honey", "Drizzle the measured honey over each bowl just before eating."),
      ],
    },
  ],
  "clover-honey-tea": [
    {
      id: "warm",
      label: "Chamomile · warm",
      servingStyle: "Warm cup",
      description: "A simple golden chamomile cup, gently sweetened with white clover honey.",
      ingredientIds: ["tea", "water", "honey"],
      extraTime: "",
      steps: [
        step(
          "Brew the chamomile",
          "Steep the chamomile in the measured water following the packet instructions.",
        ),
        step(
          "Stir in honey",
          "Remove the tea bags and stir in the measured honey until it dissolves.",
        ),
        step(
          "Serve warm",
          "Divide between cups and let the tea reach a comfortable drinking temperature.",
        ),
      ],
    },
    {
      id: "iced",
      label: "Chamomile & lemon",
      servingStyle: "Chilled glass",
      description: "The same gentle herbal tea, chilled and served with fresh lemon slices.",
      ingredientIds: ["tea", "water", "honey", "lemon", "lemon-slices", "ice"],
      extraTime: "plus cooling",
      steps: [
        step(
          "Make the infusion",
          "Brew the chamomile in the measured water and remove the tea bags.",
        ),
        step(
          "Blend and chill",
          "Dissolve the honey in the warm tea, stir in the lemon juice and let it cool.",
        ),
        step("Pour a chilled glass", "Divide between glasses with ice and add the lemon slices."),
      ],
    },
    {
      id: "rooibos",
      label: "Rooibos, lemon & mint",
      servingStyle: "Iced picnic bottle",
      description:
        "A deeper-colored rooibos infusion with lemon and mint, packed over ice for a picnic.",
      ingredientIds: ["tea", "water", "honey", "lemon", "lemon-slices", "ice"],
      overrides: { tea: { name: "Rooibos" } },
      additions: [ingredient("mint", "Fresh mint", 6, "leaves")],
      extraTime: "plus cooling",
      steps: [
        step(
          "Brew the rooibos",
          "Steep the rooibos in the measured water following its packet instructions, then remove the bags.",
        ),
        step(
          "Sweeten and cool",
          "Stir in the honey and lemon juice while warm, then cool the tea completely.",
        ),
        step(
          "Pack the bottle",
          "Add ice, lemon slices and mint to clean reusable bottles. Pour in the cooled tea and keep chilled until serving.",
        ),
      ],
    },
  ],
  "orange-fruit-crostini": [
    {
      id: "fresh",
      label: "Fig & goat cheese",
      servingStyle: "Fresh crostini",
      description:
        "Fresh fig slices over creamy goat cheese, finished with honey and a little black pepper.",
      ingredientIds: ["bread", "cheese", "fruit", "honey", "pepper"],
      steps: [
        step(
          "Toast the baguette",
          "Toast the small baguette slices until lightly crisp, then let them cool slightly.",
        ),
        step("Slice the figs", "Remove any tough stems and slice the fresh figs into rounds."),
        step(
          "Add the cheese",
          "Spread the goat cheese over the toasts and arrange the figs on top.",
        ),
        step(
          "Finish with honey",
          "Drizzle with orange blossom honey and add black pepper to taste.",
        ),
      ],
    },
    {
      id: "pear",
      label: "Pear & brie",
      servingStyle: "Warm grilled crostini",
      description: "Warm brie and gently grilled pear on small toasts, with honey and rosemary.",
      ingredientIds: ["bread", "cheese", "fruit", "honey"],
      overrides: { cheese: { name: "Brie" }, fruit: { name: "Ripe pear" } },
      additions: [ingredient("rosemary", "Finely chopped fresh rosemary", 0.5, "tsp")],
      timeMinutes: 15,
      steps: [
        step(
          "Prepare the toppings",
          "Core and thinly slice the pear. Cut the brie into thin pieces.",
        ),
        step(
          "Grill the pear",
          "Warm a grill pan and cook the pear slices for 1–2 minutes on each side until marked and slightly softened.",
        ),
        step(
          "Warm the crostini",
          "Toast the baguette, add brie and warm under the grill briefly until the cheese softens. Watch closely.",
        ),
        step(
          "Top and serve",
          "Add grilled pear, drizzle with honey and scatter over the rosemary. Serve warm.",
        ),
      ],
    },
  ],
  "orange-citrus-bowl": [
    {
      id: "bowl",
      label: "Citrus & pistachio",
      servingStyle: "Fresh yogurt bowl",
      description:
        "Orange and blood-orange pieces over yogurt, with pistachios, mint and a light honey drizzle.",
      ingredientIds: ["yogurt", "citrus", "crunch", "honey", "mint"],
      steps: [
        step(
          "Prepare the citrus",
          "Peel the oranges and blood oranges, removing seeds and tough membrane. Cut into bite-size pieces.",
        ),
        step(
          "Fill the bowls",
          "Divide the Greek yogurt between shallow bowls and arrange the citrus over it.",
        ),
        step(
          "Add crunch and fragrance",
          "Drizzle with honey, scatter over the pistachios and finish with torn mint leaves.",
        ),
      ],
    },
    {
      id: "parfait",
      label: "Blood orange & granola",
      servingStyle: "Layered dessert bowls",
      description:
        "Blood orange, Greek yogurt and crunchy granola layered in small glass dessert bowls.",
      ingredientIds: ["yogurt", "citrus", "crunch", "honey"],
      overrides: {
        citrus: { name: "Blood-orange segments" },
        crunch: { name: "Granola", amount: 30 },
      },
      steps: [
        step(
          "Prepare the blood orange",
          "Peel and segment the blood orange, removing seeds and tough membrane.",
        ),
        step(
          "Build two layers",
          "In small glass bowls, alternate yogurt, blood orange and granola. Keep a little fruit and granola for the top.",
        ),
        step(
          "Finish the dessert",
          "Arrange the reserved fruit and granola on top, then add a light drizzle of honey. Serve promptly for the best crunch.",
        ),
      ],
    },
  ],
  "orange-honey-tea": [
    {
      id: "iced",
      label: "Black tea · iced",
      servingStyle: "Iced glass",
      description: "Black tea, lemon and honey poured over ice, with a lemon slice in each glass.",
      ingredientIds: ["tea", "water", "honey", "lemon", "lemon-slices", "ice"],
      extraTime: "plus cooling",
      steps: [
        step(
          "Brew the black tea",
          "Brew the black tea in the measured water at the temperature and time on its packet, then remove the bags.",
        ),
        step(
          "Sweeten and cool",
          "Stir in the honey and lemon juice while warm, then let the tea cool.",
        ),
        step(
          "Pour over ice",
          "Divide between glasses with ice and finish each one with a lemon slice.",
        ),
      ],
    },
    {
      id: "warm",
      label: "Black tea · warm",
      servingStyle: "Warm cup",
      description: "A warm black-tea cup with lemon and orange blossom honey; leave the ice out.",
      ingredientIds: ["tea", "water", "honey", "lemon", "lemon-slices"],
      extraTime: "",
      steps: [
        step(
          "Brew the black tea",
          "Brew the black tea following its packet instructions, then remove the bags.",
        ),
        step("Blend the honey", "Stir in the honey until dissolved, then add the lemon juice."),
        step(
          "Finish the cup",
          "Divide between cups, add a lemon slice and let the tea reach a comfortable drinking temperature.",
        ),
      ],
    },
    {
      id: "green",
      label: "Green tea & ginger",
      servingStyle: "Warm ginger cup",
      description: "Warm green tea with fresh ginger, lemon and a measured spoon of blossom honey.",
      ingredientIds: ["tea", "water", "honey", "lemon", "lemon-slices"],
      overrides: { tea: { name: "Green tea" } },
      additions: [ingredient("ginger", "Fresh ginger, thinly sliced", 10, "g")],
      extraTime: "",
      steps: [
        step(
          "Infuse the ginger",
          "Put the ginger in the measured hot water for 3 minutes. Let the water cool to the green tea’s recommended brewing temperature.",
        ),
        step(
          "Brew gently",
          "Add the green tea bags and steep for the time on the packet, then remove the tea and ginger.",
        ),
        step(
          "Finish warm",
          "Stir in the honey and lemon juice. Divide between cups, add lemon slices and serve at a comfortable temperature.",
        ),
      ],
    },
  ],
  "buckwheat-rye-toast": [
    {
      id: "open",
      label: "Pear & blue cheese",
      servingStyle: "Open rye toast",
      description:
        "Open rye toasts with pear, blue cheese, pecans and a small honey-butter drizzle.",
      ingredientIds: ["bread", "cheese", "fruit", "honey", "crunch", "butter", "thyme"],
      overrides: { crunch: { name: "Pecans" } },
      steps: [
        step("Toast the rye", "Toast the rye slices until the edges are crisp."),
        step(
          "Prepare the fruit and cheese",
          "Core and thinly slice the pear. Spread or crumble the blue cheese over the toast and add the pear.",
        ),
        step(
          "Make the drizzle",
          "Melt the butter over low heat until lightly golden. Remove from the heat and stir in the measured honey.",
        ),
        step(
          "Finish the toast",
          "Spoon a little honey butter over the toast and scatter with chopped pecans and thyme leaves.",
        ),
      ],
    },
    {
      id: "apple",
      label: "Apple & cheddar",
      servingStyle: "Small warm toasts",
      description: "Small baguette toasts with melted cheddar, apple, walnuts and thyme.",
      ingredientIds: ["bread", "cheese", "fruit", "honey", "crunch", "thyme"],
      overrides: {
        bread: { name: "Baguette", amount: 4, unit: "small slices" },
        cheese: { name: "Mature cheddar" },
        fruit: { name: "Apple" },
      },
      timeMinutes: 12,
      steps: [
        step(
          "Prepare small toasts",
          "Toast the baguette slices lightly on both sides. Core and thinly slice the apple.",
        ),
        step("Layer the toppings", "Add cheddar, apple slices and walnuts to each toast."),
        step(
          "Melt the cheese",
          "Warm under the grill for 1–2 minutes until the cheddar softens. Watch closely so the nuts and bread do not burn.",
        ),
        step(
          "Finish with honey",
          "Add the measured buckwheat honey and thyme leaves, then serve the small toasts warm.",
        ),
      ],
    },
  ],
  "buckwheat-porridge": [
    {
      id: "soft",
      label: "Soft pear & walnut",
      servingStyle: "Creamy pear bowl",
      description: "Pear cooked into creamy oats, finished with walnuts, cinnamon and honey.",
      ingredientIds: ["oats", "milk", "fruit", "honey", "crunch", "cinnamon"],
      steps: [
        step(
          "Start the porridge",
          "Bring the oats and milk to a gentle simmer, stirring regularly.",
        ),
        step(
          "Soften the pear",
          "Core and dice the pear. Add it with the cinnamon and cook for 5–7 minutes, until the oats are creamy and the fruit is tender.",
        ),
        step(
          "Finish in the bowl",
          "Divide between bowls and add the walnuts and measured honey at the table.",
        ),
      ],
    },
    {
      id: "apple",
      label: "Apple & almond butter",
      servingStyle: "Warm apple topping",
      description:
        "Cinnamon apples over oat porridge, with toasted walnuts, almond butter and buckwheat honey.",
      ingredientIds: ["oats", "milk", "fruit", "honey", "crunch", "cinnamon"],
      overrides: { milk: { name: "Unsweetened almond drink" }, fruit: { name: "Apple" } },
      additions: [
        ingredient("almond-butter", "Almond butter", 1, "tbsp"),
        ingredient("chia", "Chia seeds", 2, "tsp"),
      ],
      timeMinutes: 15,
      steps: [
        step(
          "Cook the oats",
          "Simmer the oats, chia and almond drink over low heat for 5–7 minutes, stirring until creamy.",
        ),
        step(
          "Warm the apple",
          "Core and dice the apple. Cook in a separate pan with a splash of water and the cinnamon for about 5 minutes, until softened.",
        ),
        step(
          "Toast the walnuts",
          "Warm the walnuts in a dry pan for 1–2 minutes, stirring, then roughly chop them.",
        ),
        step(
          "Build the topping",
          "Spoon the porridge into bowls. Add the warm apple, walnuts, almond butter and measured honey.",
        ),
      ],
    },
  ],
  "buckwheat-mustard-salad": [
    {
      id: "salad",
      label: "Lentil garden bowl",
      servingStyle: "Fresh lentil salad",
      description:
        "Lentils, cucumber, garden vegetables and feta, brought together with honey-mustard dressing.",
      ingredientIds: [
        "pulses",
        "vegetable",
        "garden-vegetables",
        "feta",
        "parsley",
        "oil",
        "acid",
        "mustard",
        "honey",
        "seasoning",
      ],
      steps: [
        step(
          "Prepare the vegetables",
          "Drain the lentils. Dice the cucumber, yellow pepper and red onion, halve the tomatoes and chop the parsley.",
        ),
        step(
          "Whisk the dressing",
          "Whisk honey, Dijon and lemon juice. Gradually whisk in the oil and season to taste.",
        ),
        step(
          "Toss the garden bowl",
          "Combine lentils and vegetables with enough dressing to coat. Fold in the feta and parsley just before serving.",
        ),
      ],
    },
    {
      id: "chickpea",
      label: "Chickpea & olive bowl",
      servingStyle: "Hearty shared salad",
      description:
        "Chickpeas, olives, feta and crunchy vegetables with fresh dill and a savory honey dressing.",
      ingredientIds: [
        "pulses",
        "vegetable",
        "garden-vegetables",
        "feta",
        "parsley",
        "oil",
        "acid",
        "mustard",
        "honey",
        "seasoning",
      ],
      overrides: {
        pulses: { name: "Cooked, drained chickpeas" },
        "garden-vegetables": { name: "Cherry tomatoes, orange pepper & red onion, mixed" },
        acid: { name: "Red wine vinegar" },
      },
      additions: [
        ingredient("olives", "Pitted Kalamata olives", 30, "g"),
        ingredient("dill", "Fresh dill", 3, "g"),
      ],
      steps: [
        step(
          "Chop and drain",
          "Drain the chickpeas. Dice cucumber and pepper, halve the tomatoes and olives, thinly slice the onion and chop the herbs.",
        ),
        step(
          "Blend the dressing",
          "Whisk honey, Dijon and red wine vinegar. Add the olive oil gradually and season to taste.",
        ),
        step(
          "Build the shared bowl",
          "Toss the chickpeas, vegetables and olives with the dressing. Fold in feta, parsley and dill and serve in a wide bowl.",
        ),
      ],
    },
  ],
};

export function getRecipeVersions(recipe: HoneyRecipe): HoneyRecipeVersion[] {
  return (VERSIONS[recipe.id] ?? []).map((definition) => {
    const photo = getRecipePhoto(recipe.id, definition.id);
    if (!photo) throw new Error(`Missing photograph for ${recipe.id}/${definition.id}`);
    const ingredients = definition.ingredientIds.map((id) => {
      const base = recipe.ingredients.find((item) => item.id === id);
      if (!base) throw new Error(`Missing ingredient ${id} in ${recipe.id}`);
      return { ...base, ...definition.overrides?.[id], options: undefined, optional: false };
    });
    return {
      id: definition.id,
      label: definition.label,
      servingStyle: definition.servingStyle,
      description: definition.description,
      ingredients: [...ingredients, ...(definition.additions ?? [])],
      steps: definition.steps,
      photo,
      timeMinutes: definition.timeMinutes ?? recipe.timeMinutes,
      extraTime: definition.extraTime ?? recipe.extraTime,
    };
  });
}
