import type { HoneyCollection } from "../data/honeyCollections";

export function RegionalCollectionIntro({
  collection,
  honeyCount,
}: {
  collection: HoneyCollection;
  honeyCount: number;
}) {
  if (collection.presentation === "catalog") {
    return (
      <div className="min-w-0">
        <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-ink-700">
          The Honey Archive · Real Floral Varieties
        </p>
        <h1
          id="archive-hero-heading"
          className="mt-1 font-serif text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.06]"
        >
          Open a jar. <span className="italic font-normal text-honey-800">Follow a thread.</span>
        </h1>
        <p className="mt-1.5 max-w-xl text-xs sm:text-sm text-ink-700">{collection.introduction}</p>
      </div>
    );
  }
  return (
    <div className="min-w-0">
      <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-honey-800">
        The Honey Archive · Collection 01 · {collection.name}
      </p>
      <h1
        id="archive-hero-heading"
        className="mt-1 font-serif text-3xl font-semibold tracking-tight text-ink-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.06]"
      >
        {collection.title}
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700">
        {collection.introduction}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-sage-800">
        <span className="rounded-full border border-sage-600/20 bg-sage-100 px-2.5 py-1">
          {collection.region}
        </span>
        <span className="rounded-full border border-sage-600/20 bg-sage-100 px-2.5 py-1">
          {honeyCount} {honeyCount === 1 ? "honey profile" : "honey profiles"}
        </span>
        <span className="rounded-full border border-ink-900/15 bg-cream-50 px-2.5 py-1 text-ink-700">
          Published regional references
        </span>
      </div>
      <p className="mt-3 max-w-2xl text-xs leading-relaxed text-ink-700">
        Real honey varieties and documented growing regions, explored through a field guide.
        Individual jars have their own apiary, harvest and tasting records.
      </p>
    </div>
  );
}
