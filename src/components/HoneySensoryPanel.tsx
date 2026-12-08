import { useId, useState, type ReactNode, type KeyboardEvent } from "react";
import { Clock3, Droplets, Eye, Sparkles, Wind } from "lucide-react";
import type { HoneySpecimen, SensoryFacet } from "../data/honeySpecimens";
import { getSenseNote } from "../data/honeySenseNotes";
import { HoneySenseIllustration } from "./HoneySenseIllustration";
import { HoneyJarPhotograph } from "./HoneyJarPhotograph";
import { PfundColorGuide } from "./PfundColorGuide";

const FACET_CONTROLS = {
  sight: { label: "Color", Icon: Eye },
  aroma: { label: "Aroma", Icon: Wind },
  palate: { label: "Taste", Icon: Sparkles },
  texture: { label: "Texture", Icon: Droplets },
  finish: { label: "Finish", Icon: Clock3 },
} as const;

export function HoneySensoryPanel({
  specimen,
  initialFacet = "sight",
}: {
  specimen: HoneySpecimen;
  initialFacet?: SensoryFacet["id"];
}) {
  const uid = useId();
  const [selected, setSelected] = useState<SensoryFacet["id"]>(initialFacet);
  const facets = specimen.sensoryFacets;
  const active = facets.find((facet) => facet.id === selected) ?? facets[0];

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % facets.length;
    else if (event.key === "ArrowLeft") next = (index + facets.length - 1) % facets.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = facets.length - 1;
    else return;
    event.preventDefault();
    setSelected(facets[next].id);
    event.currentTarget
      .closest('[role="tablist"]')
      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }

  return (
    <section
      aria-label={`${specimen.name} five-part sensory profile`}
      className="rounded-3xl border border-ink-900/12 bg-cream-50/95 p-4 shadow-sm sm:p-5"
    >
      <h2 className="font-serif text-2xl text-ink-950">Your senses</h2>
      <div role="tablist" aria-label="Sensory dimensions" className="mt-3 grid grid-cols-5 gap-1.5">
        {facets.map((facet, index) => {
          const { label, Icon } = FACET_CONTROLS[facet.id];
          const isSelected = active.id === facet.id;
          return (
            <button
              key={facet.id}
              type="button"
              role="tab"
              aria-label={facet.label}
              id={`${uid}-tab-${facet.id}`}
              aria-controls={`${uid}-detail`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(facet.id)}
              onKeyDown={(event) => handleTabKey(event, index)}
              className={`flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-xl border px-1 py-2 text-xs font-semibold transition-colors ${isSelected ? "border-honey-800 bg-ink-900 text-cream-50" : "border-ink-900/10 bg-cream-100 text-ink-700 hover:bg-honey-200/30"}`}
            >
              <Icon
                className={`h-4 w-4 ${isSelected ? "text-honey-200" : "text-honey-800"}`}
                aria-hidden="true"
              />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-detail`}
        aria-labelledby={`${uid}-tab-${active.id}`}
        tabIndex={0}
        className="mt-3"
      >
        <HoneySenseIllustration specimen={specimen} facet={active.id} />
        <h3 className="mt-3 font-serif text-xl leading-snug text-ink-950">{active.headline}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          {getSenseNote(specimen, active)}
        </p>
        {active.id !== "palate" && (
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${active.label} descriptors`}>
            {active.descriptors.slice(0, 3).map((descriptor) => (
              <li
                key={descriptor}
                className="rounded-full border border-sage-600/15 bg-sage-100/75 px-2.5 py-1 text-xs text-sage-800"
              >
                {descriptor}
              </li>
            ))}
          </ul>
        )}
        <details
          key={active.id}
          className="mt-3 border-t border-ink-900/10 pt-3 text-xs text-ink-700"
        >
          <summary className="w-fit cursor-pointer font-semibold text-sage-800">
            Sources & reference
          </summary>
          <p className="mt-3 text-sm leading-relaxed">{active.caption}</p>
          <a
            href={active.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block underline underline-offset-3"
          >
            {active.sourceLabel}
          </a>
          <p className="mt-2 leading-relaxed">
            Drawings are tasting impressions; individual harvests, temperature and crystals can
            change your sample.
          </p>
          {active.id === "sight" && (
            <div className="mt-3">
              <PfundColorGuide />
            </div>
          )}
          {(active.id === "aroma" || active.id === "palate") && (
            <p className="mt-3 leading-relaxed">
              <a
                href="https://cambp.ucdavis.edu/knowledge-base/honey-tasting"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-3"
              >
                UC Davis tasting method
              </a>
              {" · "}
              <a
                href="https://rmi.ucdavis.edu/sites/g/files/dgvnsk2226/files/inline-files/2014-2015%20Annual%20Report.pdf#page=7"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-3"
              >
                Honey Flavor Wheel
              </a>
            </p>
          )}
        </details>
      </div>
    </section>
  );
}

export function HoneySensoryChapter({
  specimen,
  children,
}: {
  specimen: HoneySpecimen;
  reduceMotion: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div className="grid items-start gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-5 lg:row-start-1">
          <HoneySensoryPanel key={specimen.id} specimen={specimen} />
        </div>
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
          <HoneyJarPhotograph specimen={specimen} />
        </div>
      </div>
      {children}
    </div>
  );
}
