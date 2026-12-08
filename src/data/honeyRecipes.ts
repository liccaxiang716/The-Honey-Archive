export interface RecipeIngredient {
  id: string;
  name: string;
  amount?: number;
  unit?: string;
  quantity?: string;
  options?: string[];
  optional?: boolean;
}

export interface RecipeVariation {
  id: string;
  label: string;
  suggestion: string;
  stepOverrides?: Record<number, string>;
}

export interface HoneyRecipe {
  id: string;
  title: string;
  format: "toast" | "bowl" | "tea" | "salad";
  timeMinutes: number;
  extraTime?: string;
  description: string;
  whyItWorks: string;
  ingredients: RecipeIngredient[];
  steps: { title: string; instruction: string }[];
  variations: RecipeVariation[];
  recommendation: string;
}

export interface HoneyRecipeCollection {
  introduction: string;
  reference: { label: string; url: string; context: string };
  recipes: HoneyRecipe[];
}

export const RECIPE_BASE_SERVINGS = 2;

const RECIPE_COLLECTIONS: Record<string, HoneyRecipeCollection> = {
  "white-clover-01": {
    introduction:
      "Keep a little room for clover’s gentle character: a creamy toast, a fruit-filled pot, or a quiet cup of tea.",
    reference: {
      label: "Airborne · Clover serving ideas",
      url: "https://www.airborne.co.nz/products/creamed-clover-honey",
      context:
        "The producer recommends toast, warm drinks and desserts. The recipes and quantities here are original Archive kitchen suggestions.",
    },
    recipes: [
      {
        id: "clover-fruit-toast",
        title: "Creamy fruit & honey toast",
        format: "toast",
        timeMinutes: 10,
        description: "A cool, creamy spread, ripe fruit and a final ribbon of white clover honey.",
        whyItWorks:
          "A mild spread and a crisp crust leave room to notice the honey’s delicate floral and vanilla-like impressions.",
        ingredients: [
          {
            id: "bread",
            name: "Sourdough",
            amount: 2,
            unit: "slices",
            options: ["Sourdough", "Wholemeal bread"],
          },
          {
            id: "spread",
            name: "Ricotta",
            amount: 120,
            unit: "g",
            options: ["Ricotta", "Thick plain yogurt", "Unsweetened coconut yogurt"],
          },
          {
            id: "fruit",
            name: "Ripe pear",
            amount: 140,
            unit: "g",
            options: ["Ripe pear", "Ripe peach", "Fresh figs"],
          },
          { id: "honey", name: "White clover honey", amount: 2, unit: "tsp" },
          { id: "almonds", name: "Toasted sliced almonds", amount: 15, unit: "g", optional: true },
          {
            id: "zest",
            name: "Finely grated lemon zest",
            amount: 0.25,
            unit: "tsp",
            optional: true,
          },
          { id: "salt", name: "Salt", quantity: "a small pinch", optional: true },
        ],
        steps: [
          {
            title: "Toast the bread",
            instruction:
              "Toast until the edges are crisp. Let it cool for a minute while you prepare the toppings.",
          },
          {
            title: "Prepare the fruit",
            instruction: "Remove any stones or cores, then slice your chosen fruit thinly.",
          },
          {
            title: "Soften the spread",
            instruction:
              "Stir your chosen spread until smooth, adding the optional lemon zest and a small pinch of salt.",
          },
          {
            title: "Build the bite",
            instruction:
              "Divide the spread and fruit between the toasts. Drizzle the measured honey over the top and add the optional almonds just before serving.",
          },
        ],
        variations: [
          {
            id: "fresh",
            label: "Fresh & light",
            suggestion: "Keep the fruit uncooked for a cool, fresh contrast against the toast.",
          },
          {
            id: "warm",
            label: "Warm fruit",
            suggestion:
              "Choose this for a softer, warmer topping; add the honey after the fruit comes out of the pan.",
            stepOverrides: {
              1: "Slice the fruit, then soften it in a small pan with a splash of water over low heat for 2–3 minutes.",
            },
          },
        ],
        recommendation:
          "Begin with a thin drizzle. You can add a little more after tasting, especially if the fruit is tart.",
      },
      {
        id: "clover-yogurt-pots",
        title: "Berry yogurt, two ways",
        format: "bowl",
        timeMinutes: 5,
        description:
          "A quick spoon dessert or a small breakfast, with berries, honey and a little crunch.",
        whyItWorks:
          "Plain yogurt gives the honey a simple background, while berries bring a fresh counterpoint to its sweetness.",
        ingredients: [
          {
            id: "yogurt",
            name: "Thick plain yogurt",
            amount: 250,
            unit: "g",
            options: ["Thick plain yogurt", "Skyr", "Unsweetened coconut yogurt"],
          },
          {
            id: "berries",
            name: "Mixed strawberries & blueberries",
            amount: 120,
            unit: "g",
            options: [
              "Mixed strawberries & blueberries",
              "Strawberries",
              "Blueberries",
              "Raspberries",
            ],
          },
          {
            id: "crunch",
            name: "Granola",
            amount: 30,
            unit: "g",
            options: ["Granola", "Toasted oats", "Pumpkin seeds"],
          },
          { id: "honey", name: "White clover honey", amount: 2, unit: "tsp" },
          {
            id: "zest",
            name: "Finely grated lemon zest",
            amount: 0.5,
            unit: "tsp",
            optional: true,
          },
        ],
        steps: [
          {
            title: "Prepare the berries",
            instruction: "Rinse and dry the berries; hull and slice strawberries if using.",
          },
          {
            title: "Sweeten gently",
            instruction:
              "Stir half the honey into your chosen yogurt with the optional lemon zest.",
          },
          {
            title: "Layer the pots",
            instruction:
              "Divide the yogurt and berries between small glasses or bowls, alternating layers if you like.",
          },
          {
            title: "Finish with crunch",
            instruction:
              "Add your chosen crunch and the remaining honey immediately before serving.",
          },
        ],
        variations: [
          {
            id: "pot",
            label: "Little dessert pots",
            suggestion: "Use clear glasses and keep the layers visible for a small dessert.",
          },
          {
            id: "breakfast",
            label: "Breakfast bowl",
            suggestion: "Use shallow bowls so every spoonful catches fruit, yogurt and crunch.",
            stepOverrides: {
              2: "Spoon the yogurt into shallow bowls and arrange the berries over the surface.",
            },
          },
        ],
        recommendation:
          "Add granola or seeds at the table so they keep their texture. Taste before adding extra honey if your granola is already sweet.",
      },
      {
        id: "clover-honey-tea",
        title: "A gentle honey tea",
        format: "tea",
        timeMinutes: 7,
        extraTime: "plus cooling if served iced",
        description:
          "A simple herbal cup, sweetened just enough to keep the tea’s own character in view.",
        whyItWorks:
          "A small amount of mild honey can sweeten a warm drink without making the cup feel heavy.",
        ingredients: [
          {
            id: "tea",
            name: "Chamomile",
            amount: 2,
            unit: "tea bags",
            options: ["Chamomile", "Rooibos"],
          },
          { id: "water", name: "Freshly boiled water", amount: 500, unit: "ml" },
          { id: "honey", name: "White clover honey", amount: 2, unit: "tsp" },
          { id: "lemon", name: "Lemon juice", amount: 1, unit: "tsp", optional: true },
          {
            id: "lemon-slices",
            name: "Lemon slices, to garnish",
            amount: 2,
            unit: "slices",
            optional: true,
          },
          {
            id: "ice",
            name: "Ice, for the chilled option",
            amount: 150,
            unit: "g",
            optional: true,
          },
        ],
        steps: [
          {
            title: "Brew your tea",
            instruction:
              "Brew the chosen tea in the measured water following the packet’s steeping time, then remove the tea bags.",
          },
          {
            title: "Stir in the honey",
            instruction:
              "Let the tea settle to a comfortable drinking temperature. Stir in the honey until dissolved.",
          },
          {
            title: "Finish the cup",
            instruction:
              "Add the optional lemon juice a little at a time. Divide between cups, add an optional lemon slice and serve warm.",
          },
        ],
        variations: [
          {
            id: "warm",
            label: "Serve warm",
            suggestion: "Choose a warm cup for a quiet afternoon or alongside toast.",
          },
          {
            id: "iced",
            label: "Pour over ice",
            suggestion: "Dissolve the honey while the tea is warm so it blends evenly.",
            stepOverrides: {
              2: "Add the optional lemon juice, let the tea cool, then divide between glasses with the ice and optional lemon slices.",
            },
          },
        ],
        recommendation:
          "Taste the brewed tea before sweetening. Start with the measured amount of honey and adjust the next cup to your preference.",
      },
    ],
  },
  "orange-blossom-02": {
    introduction:
      "Bring the blossom to the table with fruit and cheese, a citrus bowl, or a fragrant honey tea.",
    reference: {
      label: "Savannah Bee · Orange blossom serving ideas",
      url: "https://savannahbee.com/products/orange-blossom-honey",
      context:
        "This broader variety reference suggests fruit, yogurt, ricotta toast and tea. The Archive’s recipe quantities and variations are our own suggestions.",
    },
    recipes: [
      {
        id: "orange-fruit-crostini",
        title: "Fruit & cheese crostini",
        format: "toast",
        timeMinutes: 10,
        description: "Small, crisp toasts with creamy cheese, ripe fruit and orange blossom honey.",
        whyItWorks:
          "Fruit and a little savory cheese give the honey’s floral sweetness two different places to land.",
        ingredients: [
          {
            id: "bread",
            name: "Baguette",
            amount: 4,
            unit: "small slices",
            options: ["Baguette", "Sourdough"],
          },
          {
            id: "cheese",
            name: "Fresh goat cheese",
            amount: 70,
            unit: "g",
            options: ["Fresh goat cheese", "Brie", "Cream cheese"],
          },
          {
            id: "fruit",
            name: "Fresh figs",
            amount: 120,
            unit: "g",
            options: ["Fresh figs", "Ripe pear", "Grapes"],
          },
          {
            id: "crunch",
            name: "Walnuts",
            amount: 20,
            unit: "g",
            options: ["Walnuts", "Toasted almonds", "Pumpkin seeds"],
            optional: true,
          },
          { id: "honey", name: "Orange blossom honey", amount: 2, unit: "tsp" },
          { id: "pepper", name: "Black pepper", quantity: "to taste", optional: true },
        ],
        steps: [
          {
            title: "Toast the base",
            instruction: "Toast the bread until lightly crisp, then let it cool slightly.",
          },
          {
            title: "Prepare the fruit",
            instruction: "Cut the fruit into thin slices or small pieces; halve grapes if using.",
          },
          {
            title: "Add cheese and fruit",
            instruction:
              "Divide the cheese between the toasts, spreading or slicing it as needed. Add the fruit.",
          },
          {
            title: "Finish at the table",
            instruction:
              "Add your chosen crunch if using, drizzle with the measured honey and add optional black pepper.",
          },
        ],
        variations: [
          {
            id: "fresh",
            label: "Fresh fruit",
            suggestion: "Keep the fruit cool for a fresh bite against the creamy cheese.",
          },
          {
            id: "soft",
            label: "Warm fruit",
            suggestion:
              "A gentle warming makes firm fruit softer; keep the honey for the final drizzle.",
            stepOverrides: {
              1: "Slice the fruit, then warm it in a dry pan over low heat for 2–3 minutes. Halve grapes before warming.",
            },
          },
        ],
        recommendation:
          "For a first try, choose fresh goat cheese and ripe figs. Use a small drizzle so the fruit and blossom notes both stay noticeable.",
      },
      {
        id: "orange-citrus-bowl",
        title: "Citrus yogurt bowls",
        format: "bowl",
        timeMinutes: 5,
        description:
          "Bright citrus segments over a cool, creamy bowl, finished with honey and crunch.",
        whyItWorks:
          "Plain yogurt and fresh citrus make an inviting setting for the honey’s floral, citrus-like character.",
        ingredients: [
          {
            id: "yogurt",
            name: "Plain Greek yogurt",
            amount: 250,
            unit: "g",
            options: ["Plain Greek yogurt", "Ricotta", "Unsweetened coconut yogurt"],
          },
          {
            id: "citrus",
            name: "Orange & blood-orange segments",
            amount: 180,
            unit: "g",
            options: ["Orange & blood-orange segments", "Orange segments", "Mandarin segments"],
          },
          {
            id: "crunch",
            name: "Pistachios",
            amount: 20,
            unit: "g",
            options: ["Pistachios", "Toasted almonds", "Pumpkin seeds"],
          },
          { id: "honey", name: "Orange blossom honey", amount: 2, unit: "tsp" },
          { id: "mint", name: "Fresh mint", amount: 6, unit: "leaves", optional: true },
        ],
        steps: [
          {
            title: "Prepare the citrus",
            instruction:
              "Peel the citrus and remove seeds and any tough membrane. Keep the segments in bite-size pieces.",
          },
          {
            title: "Spoon the base",
            instruction:
              "Divide the chosen creamy base between bowls and arrange the citrus on top.",
          },
          {
            title: "Add the finish",
            instruction:
              "Drizzle with honey, scatter over the chosen crunch and tear over the optional mint leaves.",
          },
        ],
        variations: [
          {
            id: "bowl",
            label: "Breakfast bowls",
            suggestion:
              "Use wide bowls so the honey can be drizzled across the fruit and yogurt together.",
          },
          {
            id: "dessert",
            label: "Small dessert glasses",
            suggestion: "For a dinner finish, build the same ingredients in small glasses.",
            stepOverrides: {
              1: "Layer the creamy base and citrus in small glasses, leaving room for the honey and crunch.",
            },
          },
        ],
        recommendation:
          "If the citrus is sharp, taste the fruit with a little yogurt before adjusting the honey. Keep the final drizzle light at first.",
      },
      {
        id: "orange-honey-tea",
        title: "Citrus honey tea",
        format: "tea",
        timeMinutes: 10,
        extraTime: "plus cooling for iced tea",
        description: "Tea, lemon and orange blossom honey, with a warm or chilled finish.",
        whyItWorks:
          "The tea gives structure, lemon brings brightness and a measured spoon of honey supplies floral sweetness.",
        ingredients: [
          {
            id: "tea",
            name: "Black tea",
            amount: 2,
            unit: "tea bags",
            options: ["Black tea", "Green tea", "Rooibos"],
          },
          { id: "water", name: "Water, heated as directed for the tea", amount: 500, unit: "ml" },
          { id: "honey", name: "Orange blossom honey", amount: 1, unit: "tbsp" },
          { id: "lemon", name: "Lemon juice", amount: 1, unit: "tbsp" },
          {
            id: "lemon-slices",
            name: "Lemon slices, to garnish",
            amount: 2,
            unit: "slices",
            optional: true,
          },
          {
            id: "ice",
            name: "Ice, for the chilled option",
            amount: 150,
            unit: "g",
            optional: true,
          },
          { id: "mint", name: "Fresh mint", amount: 6, unit: "leaves", optional: true },
        ],
        steps: [
          {
            title: "Brew the tea",
            instruction:
              "Brew the chosen tea using the water temperature and steeping time on its packet. Remove the tea bags.",
          },
          {
            title: "Blend the sweetness",
            instruction:
              "Stir the honey into the warm tea until dissolved, then add the lemon juice.",
          },
          {
            title: "Chill and pour",
            instruction:
              "Let the tea cool. Divide between glasses with the ice and add optional lemon slices or mint.",
          },
        ],
        variations: [
          {
            id: "iced",
            label: "Iced tea",
            suggestion:
              "Cool the tea before adding ice to keep it from becoming watery too quickly.",
          },
          {
            id: "warm",
            label: "Warm cup",
            suggestion: "For a warm cup, leave out the ice and add the lemon gradually.",
            stepOverrides: {
              2: "Divide the tea between cups and add optional lemon slices or mint. Let it reach a comfortable drinking temperature.",
            },
          },
        ],
        recommendation:
          "Brew the tea to its packet instructions, then adjust sweetness after tasting. A stronger brew can overpower the honey’s fragrance.",
      },
    ],
  },
  "buckwheat-03": {
    introduction:
      "Give buckwheat’s darker character a hearty partner: rye and cheese, warm porridge, or a savory honey-mustard dressing.",
    reference: {
      label: "Ames Farm · Buckwheat serving ideas",
      url: "https://www.amesfarm.com/collections/single-source-raw-honey/products/buckwheat-honey",
      context:
        "The producer suggests hearty bread, strong cheeses and sauces. The recipes, quantities and variations here are original Archive kitchen suggestions.",
    },
    recipes: [
      {
        id: "buckwheat-rye-toast",
        title: "Hearty cheese & fruit toasts",
        format: "toast",
        timeMinutes: 8,
        description:
          "A savory, fruit-topped toast with just enough buckwheat honey to notice its depth.",
        whyItWorks:
          "A firm bread and a characterful cheese can stand alongside the honey’s malty, molasses-like notes.",
        ingredients: [
          {
            id: "bread",
            name: "Rye bread",
            amount: 2,
            unit: "slices",
            options: ["Rye bread", "Wholemeal sourdough"],
          },
          {
            id: "cheese",
            name: "Blue cheese",
            amount: 60,
            unit: "g",
            options: ["Blue cheese", "Mature cheddar", "Firm goat cheese"],
          },
          {
            id: "fruit",
            name: "Ripe pear",
            amount: 140,
            unit: "g",
            options: ["Ripe pear", "Apple", "Fresh figs"],
          },
          { id: "honey", name: "Buckwheat honey", amount: 1, unit: "tsp" },
          {
            id: "crunch",
            name: "Walnuts",
            amount: 15,
            unit: "g",
            options: ["Walnuts", "Pecans", "Pumpkin seeds"],
            optional: true,
          },
          {
            id: "butter",
            name: "Butter, for a richer honey drizzle",
            amount: 10,
            unit: "g",
            optional: true,
          },
          { id: "thyme", name: "Fresh thyme leaves", quantity: "a small pinch", optional: true },
        ],
        steps: [
          {
            title: "Toast the bread",
            instruction:
              "Toast until the edges are crisp enough to support the toppings. For the optional honey-butter finish, melt the butter over low heat until lightly golden, remove from the heat and stir in the measured honey.",
          },
          {
            title: "Prepare the toppings",
            instruction:
              "Slice the fruit thinly, removing cores or stones. Slice or crumble your chosen cheese.",
          },
          {
            title: "Assemble and drizzle",
            instruction:
              "Divide cheese and fruit between the toasts. Add a thin drizzle of the measured honey or prepared honey butter, with optional crunch and thyme leaves.",
          },
        ],
        variations: [
          {
            id: "open",
            label: "Open toast",
            suggestion: "Keep the fruit uncooked for a crisp or juicy contrast with the cheese.",
          },
          {
            id: "small",
            label: "Small bites",
            suggestion: "Cut each toast into smaller pieces for a shared plate.",
            stepOverrides: {
              2: "Cut the toasted bread into small pieces. Divide cheese and fruit over them, then finish with honey or the prepared honey butter, optional crunch and thyme leaves.",
            },
          },
        ],
        recommendation:
          "Start with blue cheese and pear, or choose mature cheddar for a firmer bite. Begin with this small amount of honey and add more only after tasting.",
      },
      {
        id: "buckwheat-porridge",
        title: "Warm fruit porridge",
        format: "bowl",
        timeMinutes: 12,
        description: "Creamy oats, soft fruit and a small spoon of dark honey at the table.",
        whyItWorks:
          "Warm oats provide a simple background for the honey’s deeper, malty flavor and the texture of fruit and nuts.",
        ingredients: [
          { id: "oats", name: "Rolled oats", amount: 80, unit: "g" },
          {
            id: "milk",
            name: "Milk",
            amount: 400,
            unit: "ml",
            options: ["Milk", "Unsweetened oat drink", "Unsweetened almond drink"],
          },
          { id: "fruit", name: "Pear", amount: 150, unit: "g", options: ["Pear", "Apple"] },
          { id: "honey", name: "Buckwheat honey", amount: 2, unit: "tsp" },
          {
            id: "crunch",
            name: "Walnuts",
            amount: 20,
            unit: "g",
            options: ["Walnuts", "Toasted hazelnuts", "Pumpkin seeds"],
          },
          { id: "cinnamon", name: "Ground cinnamon", amount: 0.25, unit: "tsp", optional: true },
        ],
        steps: [
          {
            title: "Start the oats",
            instruction:
              "Put the oats and chosen milk or plant drink in a saucepan. Bring to a gentle simmer, stirring.",
          },
          {
            title: "Soften the fruit",
            instruction:
              "Core and dice the fruit. Add it to the pan with the optional cinnamon, then cook until the oats are creamy and the fruit is tender, about 5–7 minutes. Add a splash of water if needed.",
          },
          {
            title: "Finish in the bowl",
            instruction:
              "Divide between bowls, then add the measured honey and your chosen crunch.",
          },
        ],
        variations: [
          {
            id: "soft",
            label: "Soft fruit",
            suggestion: "Cook the diced fruit with the oats for a softer spoonful.",
          },
          {
            id: "crisp",
            label: "Fresh fruit",
            suggestion: "Leave the fruit uncooked when you want more crunch.",
            stepOverrides: {
              1: "Core and slice the fruit, keeping it aside. Simmer the oats with optional cinnamon until creamy, about 5–7 minutes; add a splash of water if needed.",
              2: "Divide the porridge between bowls. Top with the fresh fruit, measured honey and chosen crunch.",
            },
          },
        ],
        recommendation:
          "Add the honey in the bowl so you can adjust each portion. Keep the first spoonful small when your honey has an especially bold flavor.",
      },
      {
        id: "buckwheat-mustard-salad",
        title: "Lentil or chickpea salad",
        format: "salad",
        timeMinutes: 15,
        description:
          "A generous salad brought together with a small, savory honey-mustard dressing.",
        whyItWorks:
          "Mustard and acidity give the honey’s dark sweetness a savory setting, while pulses make the plate substantial.",
        ingredients: [
          {
            id: "pulses",
            name: "Cooked, drained lentils",
            amount: 300,
            unit: "g",
            options: [
              "Cooked, drained lentils",
              "Cooked, drained chickpeas",
              "Cooked, drained white beans",
            ],
          },
          {
            id: "greens",
            name: "Salad leaves",
            amount: 60,
            unit: "g",
            options: ["Salad leaves", "Baby spinach"],
            optional: true,
          },
          {
            id: "vegetable",
            name: "Cucumber",
            amount: 150,
            unit: "g",
            options: ["Cucumber", "Carrot"],
          },
          {
            id: "garden-vegetables",
            name: "Cherry tomatoes, yellow pepper & red onion, mixed",
            amount: 180,
            unit: "g",
            optional: true,
          },
          { id: "feta", name: "Crumbled feta", amount: 40, unit: "g", optional: true },
          { id: "parsley", name: "Fresh parsley", amount: 5, unit: "g", optional: true },
          { id: "oil", name: "Olive oil", amount: 2, unit: "tbsp" },
          {
            id: "acid",
            name: "Lemon juice",
            amount: 1,
            unit: "tbsp",
            options: ["Lemon juice", "Apple cider vinegar", "Red wine vinegar"],
          },
          { id: "mustard", name: "Dijon mustard", amount: 1, unit: "tsp" },
          { id: "honey", name: "Buckwheat honey", amount: 1, unit: "tsp" },
          { id: "seasoning", name: "Salt and black pepper", quantity: "to taste" },
        ],
        steps: [
          {
            title: "Prepare the salad",
            instruction:
              "Drain the cooked pulses well. Rinse any greens, then slice or dice the cucumber or carrot. If using the garden toppings, halve the tomatoes, finely dice the pepper and onion, and chop the parsley.",
          },
          {
            title: "Whisk the dressing",
            instruction:
              "Whisk the mustard, honey and chosen lemon juice or vinegar. Add the oil gradually, then season to taste.",
          },
          {
            title: "Toss and serve",
            instruction:
              "Toss the pulses and prepared vegetables with enough dressing to coat. Add any greens, optional feta and parsley just before serving. Serve the remaining dressing alongside.",
          },
        ],
        variations: [
          {
            id: "salad",
            label: "Fresh salad",
            suggestion:
              "For the pictured garden bowl, add the optional vegetables, feta and parsley. Fold in salad leaves if you like, just before serving.",
          },
          {
            id: "side",
            label: "A hearty side",
            suggestion:
              "Serve the dressed pulses on a bed of greens for a more substantial side dish.",
            stepOverrides: {
              2: "Toss the pulses and prepared vegetables with the dressing. Arrange any greens on a platter, spoon the dressed mixture over them, then add optional feta and parsley.",
            },
          },
        ],
        recommendation:
          "Try the dressing on one spoonful before dressing the whole salad. Adjust with a little more acid for brightness or honey for sweetness.",
      },
    ],
  },
};

export function getHoneyRecipes(honeyId: string): HoneyRecipeCollection | undefined {
  return RECIPE_COLLECTIONS[honeyId];
}

export function formatRecipeAmount(ingredient: RecipeIngredient, servings: 2 | 4): string {
  if (ingredient.amount === undefined) return ingredient.quantity ?? "as needed";
  const amount = (ingredient.amount * servings) / RECIPE_BASE_SERVINGS;
  const whole = Math.floor(amount);
  const fraction = Math.round((amount - whole) * 100) / 100;
  const symbol = ({ 0.25: "¼", 0.5: "½", 0.75: "¾" } as Record<number, string>)[fraction];
  const number = symbol ? `${whole || ""}${symbol}` : String(amount);
  return `${number}${ingredient.unit ? ` ${ingredient.unit}` : ""}`;
}
