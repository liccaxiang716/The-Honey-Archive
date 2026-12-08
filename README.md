# The Honey Archive

React, TypeScript, Vite, and Tailwind CSS application imported from the supplied Figma Make ZIP.

Source project: [Build The Honey Archive](https://www.figma.com/make/K0prLuSK69FDHXBwWI5lHg/Build-The-Honey-Archive).

## GitHub Pages

Repository: [liccaxiang716/The-Honey-Archive](https://github.com/liccaxiang716/The-Honey-Archive).

Website address: [The Honey Archive](https://liccaxiang716.github.io/The-Honey-Archive/).

The GitHub Actions workflow in `.github/workflows/deploy.yml` installs the locked dependencies, checks TypeScript, builds the site and deploys it after pushes to `main`. The repository's Settings → Pages → Source must be set to **GitHub Actions**. Deployment progress is available in the repository's Actions tab.

The production build uses `PUBLIC_BASE_PATH=/The-Honey-Archive/`. Public image URLs and the favicon include this base path; local development continues to use `/`. For a custom domain later, change `PUBLIC_BASE_PATH` in the workflow to `/` and configure the domain in GitHub Pages.

For a standard checkout, install Node.js 22 and pnpm 10.34.3, run `pnpm install --frozen-lockfile`, then use `pnpm dev` or `pnpm build`. The `run-local.sh` convenience script below is specific to the original Codex workspace runtime.

## Run locally

This workspace has a compatible Node.js 22.23.5 runtime, pnpm 10.34.3, and the project's locked dependencies installed. From this project directory, start the development server with:

```sh
./run-local.sh
```

Open [the Honey Archive preview](http://localhost:8445). The launcher enables file polling so edits update reliably in this desktop environment. The updated preview uses port 8445; earlier preview processes could not be restarted from this session, so use the current preview link above. The launcher uses the runtime in `../../work/honey-runtime` and binds the server to this computer's loopback interface.

The same launcher supports the project's other commands:

```sh
./run-local.sh build
./run-local.sh exec tsc --noEmit
```

To run a copy outside this workspace, install Node.js 22 and pnpm 10.34.3 as specified by `.mise.toml`, then run:


```sh
pnpm install --frozen-lockfile
pnpm dev
```

To create a production build with that standard setup, run:

```sh
pnpm build
```

## Restored three-jar collection

The opening library is restored to White Clover, Orange Blossom, and Buckwheat, with archive labels ARC-01, ARC-02, and ARC-03. White Clover is the featured center jar, Orange Blossom is on the left, and Buckwheat is on the right. The compact “Open a jar. Follow a thread.” introduction and landscape titles are restored.

The stories retain their sourced botanical origins, five sensory dimensions, Pfund guide, UC Davis references, and explanations of multiple nectar sources. White Clover uses the complete interactive story. The documented regional examples are New Zealand for clover, Florida for orange blossom, and Minnesota for buckwheat. These are variety guides without individually traced harvest lots.

Collection membership lives in `src/data/honeyCollections.ts`. The active `original` collection preserves the catalog’s labels and shelf positions, and drives navigation, pairing choices, explored counts and comparison. The later Florida collection and its additional profiles are retained in the source for future use and are outside the active library.

## Real floral stories

The home page distinguishes named floral honey with a predominant source from multifloral / wildflower honey. Profiles support multiple characteristic nectar sources and explain that other flowering plants may contribute. Orange blossom lists sweet orange and other citrus species. No exact flower mixture or percentage is inferred for an undocumented harvest. The explanation links to FAO, the Natural History Museum, and the National Honey Board.

The starting reference is [HonestBee's explanation of floral sources](https://honestbeeltd.com/faqs/how-do-the-type-of-flowers-affect-honey), checked against producer information, NC State Extension plant profiles, UF/IFAS, and the University of Delaware Apiary. Sources and photograph credits are available within each story. Botanical photographs also have a credit record in `public/images/botanical/CREDITS.md`.

The skep hive is reserved for the home page. Story scenes use wax comb, bees, and appropriate flowers. The home scene is hidden while a story or pairing window is open.

The library's “Follow the bee” card now uses a separate close-up of a honeybee gathering nectar from white clover, rather than reusing “Follow the flowers.” The source and CC BY-SA 4.0 attribution appear beneath the cards. Metadata live in `src/data/libraryPhotos.ts` and the botanical credit record includes the image's original location and creator.

## Sensory profiles and reference guides

The Senses chapter is a compact visual guide with exactly five tabs: color, aroma, taste / flavor, texture / mouthfeel, and finish / aftertaste. Each tab pairs one illustration with a short story note. Color uses a jar and color swatches, aroma uses the appropriate blossom and scent lines, taste uses flavor-impression drawings, texture uses a pouring ribbon, and finish uses a fading trail. The extra tasting stages, vocabulary section and texture/light studio have been removed from this page.

Clover includes delicate vanilla and buttery impressions documented by Airborne’s creamed-clover example. Orange blossom follows sweetness, blossom perfume and a citrus ending. Buckwheat follows malt and molasses, with plum, cherry and a tobacco-like note attributed to a separate Ames Farm example. Detailed context is folded under “Sources & reference.” Brief notes live in `src/data/honeySenseNotes.ts`, and `src/components/HoneySenseIllustration.tsx` contains the native vector drawings. Longer source material remains in `src/data/honeySensoryStories.ts`.

Each honey’s story shows only its own matching photograph: Marsh’s Honey creamed white clover from Central Otago, Hani Honey Company orange blossom from Florida, or a buckwheat honey close-up by Maja Dumat. There is no photo chooser or promotion of other jars inside a story. Collection comparison is available only as an explicit library action; story navigation returns to the library or revisits the same honey. Producer images retain their rights attribution, and the buckwheat image retains its CC BY 2.0 link. Files and the full credit record live in `public/images/jars/`; photo metadata live in `src/data/honeyJarPhotos.ts`.

Each honey has five sourced dimensions: color, aroma, taste / flavor, texture / mouthfeel, and finish / aftertaste. Both story layouts use the same keyboard-accessible sensory panel, and the comparison page summarizes all five. The notes describe published variety references; individual harvests, temperature, and crystallization can change the experience.

The color guide shows the seven USDA Pfund classes with their boundaries. Screen swatches are approximate, and the illustrated jars have no measured batch readings. The saved clover catalog profile identifies Airborne's published 10–35 mm Pfund range specifically as a New Zealand varietal reference. Numeric sensory and viscosity ratings have been removed; the drawing's liquid-body parameter controls artwork only.

The aroma and taste reference folds retain links to [UC Davis's tasting method](https://cambp.ucdavis.edu/knowledge-base/honey-tasting) and its [Honey Flavor Wheel reference](https://rmi.ucdavis.edu/sites/g/files/dgvnsk2226/files/inline-files/2014-2015%20Annual%20Report.pdf#page=7). The color tab’s reference fold contains the Pfund guide and links to the [USDA color standards](https://www.ams.usda.gov/sites/default/files/media/Extracted_Honey_Standard%5B1%5D.pdf) and reference poster. Each sensory detail includes its source.

## Recipes and pairing choices

The Bite chapter offers three recipes for each active honey, with one complete recipe shown at a time:

| Honey | Recipe options |
| --- | --- |
| White Clover | Creamy fruit & honey toast; berry yogurt, two ways; a gentle honey tea |
| Orange Blossom | Fruit & cheese crostini; citrus yogurt bowls; citrus honey tea |
| Buckwheat | Hearty cheese & fruit toasts; warm fruit porridge; lentil or chickpea salad |

Each recipe includes measured ingredients, preparation steps, approximate preparation time, a pairing explanation and a kitchen suggestion. The 2 / 4 serving control scales ingredient quantities. Ingredient and serving choices are now grouped into twenty photographed versions, each with a complete matching ingredient list and preparation method. Selecting a version changes its photo, selected recipe thumbnail, ingredients, timing and steps together. The pairing finder opens its matching recipe directly, including the tea option for the herbal-tea prompt.

Twenty real finished-dish photographs cover all twenty versions across the nine recipes. Choices include pear versus warm peach toast; layered berry pots versus a three-berry breakfast bowl; chamomile and iced rooibos; fig/goat-cheese versus grilled pear/brie crostini; fresh citrus yogurt versus a blood-orange granola parfait; black tea and warm ginger green tea; pear/blue-cheese rye versus small apple/cheddar toasts; pear porridge versus apple/almond-butter porridge; and lentil versus chickpea/olive salad. Each choice has its own photograph. Captions name the pictured ingredients and link to the culinary source. The photos are credited serving examples, not evidence of a particular floral honey or an Archive kitchen test. Version definitions live in `src/data/recipeVersions.ts`, photo metadata in `src/data/recipePhotos.ts`, and the full credit record in `public/images/recipes/CREDITS.md`.

Recipes and quantities are original Archive kitchen suggestions. Linked producer references inform the honey’s character and broad serving ideas; the recipe notes distinguish those references from the Archive’s own quantities and variations. Recipe data live in `src/data/honeyRecipes.ts`, and both story layouts share `src/components/HoneyRecipeBook.tsx`. The previous illustrative pairing scores and short taste-along cards have been replaced by practical recipes. The five-sense page is unchanged.

## Verification

- The initial import verified all 62 files against the supplied ZIP; the source has since been updated as described above.
- Dependencies installed successfully using the frozen lockfile.
- Production build and TypeScript checks pass with the workspace Node runtime.
- The local development server remains running on port 8445 and reports hot updates for the collection changes.
- React rendering checks cover all 15 active story chapters and the comparison view, including the complete interactive clover story.
- Home, navigation and pairing checks cover the original three profiles, archive labels, shelf positions, landscape titles, a three-profile progress count and original pairing choices.
- Stories, tasting notes and the pairing window exclude the skep; the home page retains it.
- All 25 sensory detail states across the active and saved catalog profiles are checked for references. The seven Pfund classes are present.
- Checks confirm exactly five tabs, one active visual note and concise visible text in each sensory state. All 15 active story chapters exclude other-honey photographs and collection-comparison actions. Each individual photo retains its matching honey, source and rights attribution.
- Recipe checks cover all nine recipes, twenty photographed versions and forty scaled views, including every ingredient, honey quantities, fractional measures, version-specific steps and linked recipe selection in both story layouts.
- React DOM interaction checks exercise 69 control clicks across the nine recipes and all twenty versions, checking that the hero photo, selected recipe thumbnail, ingredients, method and serving quantities stay synchronized.
- All 37 active image assets pass local existence and HTTP loading checks, including the twenty dish photographs and the new library bee photograph. Checks also confirm that the three library thread cards use different images and retain the bee image's source and license.

Browser interaction and screenshot checks could not run in this Codex session: its embedded browser runtime fails to start, and macOS blocks the alternative browser launcher. The development server remains running and can be opened through the preview link above.

The `src` directory contains the application, `public` contains the images and favicon, and `.figma` contains the original Figma Make configuration.
