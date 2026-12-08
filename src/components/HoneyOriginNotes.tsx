import { publicAsset } from "../lib/publicAsset";
import type { HoneySpecimen } from "../data/honeySpecimens";

const PHOTO_CREDITS: Record<
  string,
  { author: string; title: string; source: string; license: string; licenseUrl: string }
> = {
  [publicAsset("/images/botanical/white-clover-flower.jpg")]: {
    author: "Cathy Dewitt",
    title: "White clover flower · Wake County, North Carolina",
    source: "https://plants.ces.ncsu.edu/plants/trifolium-repens/",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  [publicAsset("/images/botanical/white-clover-leaves.jpg")]: {
    author: "Calla Veazie",
    title: "White clover leaves",
    source: "https://plants.ces.ncsu.edu/plants/trifolium-repens/",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  [publicAsset("/images/botanical/orange-blossom.jpg")]: {
    author: "Melodie Badger",
    title: "Sweet orange blossom · March, North Carolina",
    source: "https://plants.ces.ncsu.edu/plants/citrus-x-sinensis/",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  [publicAsset("/images/botanical/buckwheat-flowers.jpg")]: {
    author: "rauter25",
    title: "Buckwheat flowers and leaves",
    source: "https://plants.ces.ncsu.edu/plants/fagopyrum-esculentum/",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  [publicAsset("/images/botanical/buckwheat-field.jpg")]: {
    author: "Babij",
    title: "Field of buckwheat",
    source: "https://plants.ces.ncsu.edu/plants/fagopyrum-esculentum/",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
};

export function BotanicalPhotoCredit({ imageUrl }: { imageUrl: string }) {
  const illustration = {
    [publicAsset("/images/botanical/saw-palmetto.svg")]: {
      title: "Saw palmetto · Botanical teaching illustration",
      source:
        "https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/palms-and-cycads/saw-palmetto/",
    },
    [publicAsset("/images/botanical/florida-flowers.svg")]: {
      title: "Citrus and saw palmetto · Two possible nectar contributors",
      source: "https://hanihoneycompany.com/about-us/",
    },
  }[imageUrl];
  if (illustration)
    return (
      <p className="mt-2 text-[10px] leading-relaxed text-ink-700">
        {illustration.title} · The Honey Archive ·{" "}
        <a
          href={illustration.source}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          Botanical / regional reference ↗
        </a>
      </p>
    );
  const credit = PHOTO_CREDITS[imageUrl];
  if (!credit) return null;
  return (
    <p className="mt-2 text-[10px] leading-relaxed text-ink-700">
      <a
        href={credit.source}
        target="_blank"
        rel="noreferrer"
        className="underline decoration-ink-900/25 underline-offset-2 hover:text-honey-800"
      >
        {credit.title} · {credit.author}
      </a>
      {" · "}
      <a
        href={credit.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2"
      >
        {credit.license}
      </a>
      {" · Display cropped"}
    </p>
  );
}

export function HoneyOriginNotes({ specimen }: { specimen: HoneySpecimen }) {
  const photos = [
    ...new Set([
      specimen.landscapeImageUrl,
      ...(specimen.landscapePins ?? []).map((pin) => pin.imageUrl),
    ]),
  ];
  return (
    <aside
      aria-label={`${specimen.name} floral origin and sources`}
      className="mt-7 rounded-3xl border border-sage-600/20 bg-sage-100/55 p-5 sm:p-6"
    >
      <div className="grid gap-5 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-sage-800">
            The floral origins
          </p>
          <h2 className="mt-2 font-serif text-2xl text-ink-950">{specimen.floralSource}</h2>
          <ul className="mt-2 space-y-2 text-sm text-sage-800">
            {specimen.nectarSources.map((source) => (
              <li key={source.botanicalName}>
                {specimen.nectarSources.length > 1 && (
                  <span className="block text-xs font-semibold">{source.commonName}</span>
                )}
                <span className="italic">{source.botanicalName}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-700">
            Characteristic sources, rather than a complete inventory of a jar’s flowers.
          </p>
        </div>
        <div className="md:col-span-8">
          <dl className="grid gap-3 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-ink-700">Documented growing region</dt>
              <dd className="mt-1 font-semibold text-ink-950">{specimen.originRegion}</dd>
            </div>
            <div>
              <dt className="text-ink-700">Typical bloom / honey-flow season</dt>
              <dd className="mt-1 font-semibold text-ink-950">{specimen.seasonWindow}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-ink-900">{specimen.originStory}</p>
          <p className="mt-3 border-l-2 border-sage-600/35 pl-3 text-xs leading-relaxed text-sage-800">
            {specimen.originMixNote}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-ink-700">
            {specimen.crystallizationNote}
          </p>
        </div>
      </div>
      {specimen.regionalReference && (
        <section
          aria-label="Regional origin evidence"
          className="mt-5 rounded-2xl border border-sage-600/20 bg-cream-50/85 p-4"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-sage-800">
            Regional origin evidence
          </p>
          <h3 className="mt-1 font-serif text-xl text-ink-950">
            A real variety, a documented region.
          </h3>
          <a
            className="mt-2 inline-block text-xs font-semibold text-sage-800 underline underline-offset-3"
            href={specimen.regionalReference.url}
            target="_blank"
            rel="noreferrer"
          >
            {specimen.regionalReference.title} ↗
          </a>
          <p className="mt-2 text-xs text-ink-900">
            Published growing region: {specimen.regionalReference.region}
          </p>
          {specimen.regionalReference.reportedHarvest && (
            <p className="mt-1 text-[11px] text-ink-700">
              Dated source example: {specimen.regionalReference.reportedHarvest}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-ink-700">
            {specimen.regionalReference.note}
          </p>
        </section>
      )}
      <div className="mt-5 rounded-2xl border border-sage-600/15 bg-cream-50/75 px-4 py-3">
        <h3 className="font-serif text-lg text-sage-800">What the flower changes</h3>
        <p className="mt-1 text-xs leading-relaxed text-ink-700">
          Different nectars bring different mixtures of sugars and aroma compounds. The floral
          source helps shape flavor, color and crystallization; weather and handling also leave
          their mark.
        </p>
      </div>
      <details className="mt-5 border-t border-sage-600/20 pt-4 text-xs text-ink-700">
        <summary className="w-fit cursor-pointer rounded font-semibold text-sage-800 underline-offset-4 hover:underline">
          Sources & botanical image credits
        </summary>
        <ul className="mt-3 space-y-2">
          {specimen.sources.map((source) => (
            <li key={source.url}>
              <a
                className="underline decoration-sage-600/40 underline-offset-3 hover:text-honey-800"
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                {source.label} ↗
              </a>
            </li>
          ))}
          <li>
            <a
              className="underline decoration-sage-600/40 underline-offset-3 hover:text-honey-800"
              href="https://www.fao.org/4/i0842e/i0842e10.pdf#page=4"
              target="_blank"
              rel="noreferrer"
            >
              FAO · Predominant-source and multifloral honey ↗
            </a>
          </li>
          <li>
            <a
              className="underline decoration-sage-600/40 underline-offset-3 hover:text-honey-800"
              href="https://www.nhm.ac.uk/discover/what-is-honey.html"
              target="_blank"
              rel="noreferrer"
            >
              Natural History Museum · Named honeys can contain other nectars ↗
            </a>
          </li>
          <li>
            <a
              className="underline decoration-sage-600/40 underline-offset-3 hover:text-honey-800"
              href="https://www.udel.edu/academics/colleges/canr/departments/entomology-and-wildlife-ecology/affiliated-centers/udapiary/"
              target="_blank"
              rel="noreferrer"
            >
              University of Delaware Apiary · Nectar to honey ↗
            </a>
          </li>
        </ul>
        <div className="mt-4">
          {photos.map((imageUrl) => (
            <BotanicalPhotoCredit key={imageUrl} imageUrl={imageUrl} />
          ))}
        </div>
        <p className="mt-4 leading-relaxed">
          These are profiles of honey varieties, rather than individual harvest lots. The
          photographs and teaching illustrations identify plants; they do not document a particular
          apiary. Jar colors and flight paths are illustrative. Pairings are suggestions to try.
        </p>
      </details>
    </aside>
  );
}

export function FloralOriginsGuide() {
  return (
    <section
      aria-labelledby="floral-origin-guide-heading"
      className="mt-6 rounded-3xl border border-sage-600/20 bg-sage-100/45 p-5 sm:p-6"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-sage-800">
        Reading a honey’s floral story
      </p>
      <h2
        id="floral-origin-guide-heading"
        className="mt-2 font-serif text-2xl text-ink-950 sm:text-3xl"
      >
        One jar can hold many flowers.
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-sage-600/15 bg-cream-50/85 p-4">
          <h3 className="font-serif text-xl text-ink-900">Named floral honey</h3>
          <p className="mt-2 text-xs leading-relaxed text-ink-700">
            Often called monofloral: one botanical source predominates, but nectar from other
            flowers may also be present. Orange blossom honey can include nectar from several citrus
            species and other nearby flowers.
          </p>
        </div>
        <div className="rounded-2xl border border-sage-600/15 bg-cream-50/85 p-4">
          <h3 className="font-serif text-xl text-ink-900">Multifloral / wildflower honey</h3>
          <p className="mt-2 text-xs leading-relaxed text-ink-700">
            Several nectar sources contribute without one predominating. The mix follows what blooms
            around the colony, so the same place can produce a different honey in another season.
          </p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-700">
        The collection explores characteristic floral sources. Its reference profiles do not
        establish the full flower mixture or proportions of an individual harvest.
      </p>
      <p className="mt-3 text-[11px] text-sage-800">
        Read more:{" "}
        <a
          className="underline underline-offset-3"
          href="https://www.fao.org/4/i0842e/i0842e10.pdf#page=4"
          target="_blank"
          rel="noreferrer"
        >
          FAO floral-source guide
        </a>
        {" · "}
        <a
          className="underline underline-offset-3"
          href="https://www.nhm.ac.uk/discover/what-is-honey.html"
          target="_blank"
          rel="noreferrer"
        >
          Natural History Museum
        </a>
      </p>
    </section>
  );
}
