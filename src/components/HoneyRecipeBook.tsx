import { useId, useState } from "react";
import { Clock3, Coffee, Salad, Sandwich, Soup, Users } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { formatRecipeAmount, getHoneyRecipes, type HoneyRecipe } from "../data/honeyRecipes";
import { getRecipePhoto } from "../data/recipePhotos";
import { getRecipeVersions } from "../data/recipeVersions";

const FORMAT_ICONS = { toast: Sandwich, bowl: Soup, tea: Coffee, salad: Salad };

export function HoneyRecipeBook({
  specimen,
  initialRecipeId,
  initialServings = 2,
  initialVariationId,
  initialVersionId,
}: {
  specimen: HoneySpecimen;
  initialRecipeId?: string;
  initialServings?: 2 | 4;
  initialVariationId?: string;
  initialVersionId?: string;
}) {
  const uid = useId();
  const collection = getHoneyRecipes(specimen.id);
  const [selectedId, setSelectedId] = useState(initialRecipeId);
  const [servings, setServings] = useState<2 | 4>(initialServings);
  const [versionId, setVersionId] = useState(initialVersionId ?? initialVariationId);
  if (!collection) return null;
  const recipe = collection.recipes.find((item) => item.id === selectedId) ?? collection.recipes[0];
  const versions = getRecipeVersions(recipe);
  const version = versions.find((item) => item.id === versionId) ?? versions[0];
  const photo = version.photo;

  function selectRecipe(next: HoneyRecipe) {
    if (next.id === recipe.id) return;
    setSelectedId(next.id);
    setVersionId(undefined);
  }

  return (
    <section
      aria-label={`${specimen.name} recipes`}
      data-recipe-honey={specimen.id}
      className="space-y-5"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-honey-800">
          The Archive kitchen · {specimen.name}
        </p>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink-700">
          {collection.introduction}
        </p>
      </div>

      <div
        role="group"
        aria-label={`Choose a recipe for ${specimen.name}`}
        className="grid gap-2 sm:grid-cols-3"
      >
        {collection.recipes.map((item) => {
          const Icon = FORMAT_ICONS[item.format];
          const active = item.id === recipe.id;
          const thumbnail = active ? photo : getRecipePhoto(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              aria-controls={`${uid}-recipe`}
              onClick={() => selectRecipe(item)}
              className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors ${active ? "border-honey-800 bg-honey-200/40 text-ink-950 ring-1 ring-honey-800/30" : "border-ink-900/12 bg-cream-50 text-ink-700 hover:bg-cream-200/60"}`}
            >
              {thumbnail ? (
                <img
                  src={thumbnail.imageUrl}
                  alt=""
                  width={thumbnail.width}
                  height={thumbnail.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: thumbnail.objectPosition }}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-honey-600/20 bg-cream-50">
                  <Icon className="h-4 w-4 text-honey-800" aria-hidden="true" />
                </span>
              )}
              <span>
                <span className="block font-serif text-lg leading-snug">{item.title}</span>
                <span className="mt-1 block text-xs text-ink-600">
                  About {active ? version.timeMinutes : item.timeMinutes} min
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div>
        <p id={`${uid}-version-heading`} className="text-sm font-semibold text-sage-800">
          Choose ingredients & serving style
        </p>
        <div
          role="group"
          aria-labelledby={`${uid}-version-heading`}
          className="mt-2 flex flex-wrap gap-2"
        >
          {versions.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={version.id === item.id}
              aria-controls={`${uid}-recipe`}
              data-version-option={item.id}
              onClick={() => setVersionId(item.id)}
              className={`min-h-12 rounded-xl border px-4 py-2 text-left transition-colors ${version.id === item.id ? "border-sage-800 bg-sage-800 text-cream-50" : "border-sage-600/25 bg-sage-100/60 text-sage-800 hover:bg-sage-100"}`}
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className="mt-0.5 block text-xs opacity-80">{item.servingStyle}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-ink-600">
          Each choice updates the photo, ingredients and steps together.
        </p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {recipe.title}, {version.label}, {version.servingStyle}, {servings} servings. Photograph,
        ingredients and method updated.
      </p>

      <article
        id={`${uid}-recipe`}
        aria-labelledby={`${uid}-title`}
        data-recipe-id={recipe.id}
        data-recipe-version={version.id}
        className="overflow-hidden rounded-3xl border border-ink-900/12 bg-cream-50 shadow-sm"
      >
        <header className="grid gap-5 border-b border-ink-900/10 bg-gradient-to-r from-honey-200/30 to-cream-50 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-7">
          {photo && (
            <figure className="min-w-0 lg:col-span-5">
              <img
                key={photo.id}
                src={photo.imageUrl}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                decoding="async"
                data-recipe-photo={recipe.id}
                data-photo-id={photo.id}
                style={{ objectPosition: photo.objectPosition }}
                className="aspect-[4/3] w-full rounded-2xl bg-cream-200 object-cover"
              />
              <figcaption className="mt-2 text-xs leading-relaxed text-ink-600">
                <span className="block">Serving example · {photo.caption}</span>
                <a
                  href={photo.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sage-800 underline decoration-sage-600/40 underline-offset-2"
                >
                  Photo: {photo.credit}
                </a>
              </figcaption>
            </figure>
          )}
          <div className={photo ? "min-w-0 lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex flex-wrap items-center gap-3">
              <h2 id={`${uid}-title`} className="font-serif text-3xl leading-tight text-ink-950">
                {recipe.title}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 bg-cream-50 px-3 py-1.5 text-xs text-ink-700">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                About {version.timeMinutes} min{version.extraTime ? ` · ${version.extraTime}` : ""}
              </span>
            </div>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-700">
              {version.description}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sage-800">
              <span className="font-semibold">Why this honey: </span>
              {recipe.whyItWorks}
            </p>
          </div>
        </header>

        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8">
          <section aria-labelledby={`${uid}-ingredients`} className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 id={`${uid}-ingredients`} className="font-serif text-2xl text-ink-950">
                Ingredients
              </h3>
              <div
                role="group"
                aria-label="Recipe servings"
                className="flex items-center gap-1.5 rounded-full border border-ink-900/10 bg-cream-100 p-1 text-xs text-ink-700"
              >
                <Users className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">Servings</span>
                {([2, 4] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    aria-label={`${count} servings`}
                    aria-pressed={servings === count}
                    onClick={() => setServings(count)}
                    className={`min-h-8 min-w-8 rounded-full px-2 font-semibold ${servings === count ? "bg-ink-900 text-cream-50" : "hover:bg-cream-200"}`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-600">
              Serves {servings}. Ingredients for {version.label.toLowerCase()}.
            </p>
            <ul className="mt-3 divide-y divide-ink-900/10">
              {version.ingredients.map((ingredient) => (
                <li
                  key={ingredient.id}
                  className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-2 py-3 text-sm"
                >
                  <span
                    className="pt-1 font-mono text-xs leading-relaxed text-honey-800"
                    data-ingredient-amount={ingredient.id}
                  >
                    {formatRecipeAmount(ingredient, servings)}
                  </span>
                  <div className="min-w-0">
                    <span className="block pt-1 leading-relaxed text-ink-900">
                      {ingredient.name}
                    </span>
                    {ingredient.optional && (
                      <span className="mt-1 block text-xs text-ink-600">Optional</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby={`${uid}-method`} className="lg:col-span-7">
            <h3 id={`${uid}-method`} className="font-serif text-2xl text-ink-950">
              Make it
            </h3>
            <p className="mt-2 text-sm text-sage-800">{version.servingStyle}</p>
            <ol className="mt-5 space-y-5">
              {version.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-honey-600/25 bg-honey-200/40 font-mono text-xs text-honey-800"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-ink-950">{step.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-700">{step.instruction}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="mt-6 rounded-2xl border border-honey-600/20 bg-honey-200/25 p-4">
              <h4 className="text-sm font-semibold text-honey-800">Kitchen suggestion</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{recipe.recommendation}</p>
            </aside>
          </section>
        </div>

        <details className="border-t border-ink-900/10 px-5 py-4 text-xs text-ink-700 sm:px-6">
          <summary className="w-fit cursor-pointer font-semibold text-sage-800">
            Recipe notes & pairing reference
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed">
            {collection.reference.context} Preparation times are approximate; adjust sweetness to
            your ingredients and taste.
          </p>
          <p className="mt-2 max-w-3xl leading-relaxed">
            Photographs are credited serving examples of these dishes. They do not document the
            honey variety used or an Archive kitchen test. Image rights remain with the original
            creators and publishers.
          </p>
          <a
            href={collection.reference.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sage-800 underline underline-offset-3"
          >
            {collection.reference.label}
          </a>
        </details>
      </article>
    </section>
  );
}
