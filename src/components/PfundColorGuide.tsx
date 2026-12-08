export const PFUND_BANDS = [
  {
    name: "Water White",
    range: "≤ 8",
    description: "8 millimeters Pfund or less",
    swatch: "#FFF8DF",
  },
  {
    name: "Extra White",
    range: "> 8–17",
    description: "Over 8 through 17 millimeters Pfund",
    swatch: "#F5E2A5",
  },
  {
    name: "White",
    range: "> 17–34",
    description: "Over 17 through 34 millimeters Pfund",
    swatch: "#EBC76C",
  },
  {
    name: "Extra Light Amber",
    range: "> 34–50",
    description: "Over 34 through 50 millimeters Pfund",
    swatch: "#DDA34A",
  },
  {
    name: "Light Amber",
    range: "> 50–85",
    description: "Over 50 through 85 millimeters Pfund",
    swatch: "#BA712A",
  },
  {
    name: "Amber",
    range: "> 85–114",
    description: "Over 85 through 114 millimeters Pfund",
    swatch: "#84451E",
  },
  {
    name: "Dark Amber",
    range: "> 114",
    description: "Over 114 millimeters Pfund",
    swatch: "#4C2818",
  },
] as const;

export function PfundColorGuide() {
  return (
    <section
      aria-label="Pfund honey color reference"
      className="rounded-3xl border border-ink-900/12 bg-cream-50/95 p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-honey-800">
            Look closely · Color reference
          </p>
          <h2 className="mt-1 font-serif text-2xl text-ink-950">The Pfund honey color guide</h2>
        </div>
        <span className="rounded-full border border-ink-900/15 bg-cream-100 px-3 py-1 text-[10px] font-medium text-ink-700">
          mm Pfund
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {PFUND_BANDS.map((band) => (
          <li
            key={band.name}
            className="overflow-hidden rounded-xl border border-ink-900/15 bg-cream-50"
          >
            <div
              className="h-12 border-b border-ink-900/10"
              style={{ backgroundColor: band.swatch }}
              aria-hidden="true"
            />
            <div className="px-2.5 py-2.5">
              <p className="min-h-8 text-[11px] font-semibold leading-snug text-ink-900">
                {band.name}
              </p>
              <p className="mt-1 font-mono text-[10px] text-ink-700" aria-label={band.description}>
                {band.range}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-relaxed text-ink-700">
        Screen swatches are approximate. A Pfund reading requires a physical honey sample and
        suitable color-measuring equipment. The illustrated jars have no measured batch readings.
      </p>
      <p className="mt-2 text-xs leading-relaxed text-ink-700">
        Record color and flavor as separate observations; a color class describes appearance.
      </p>
      <p className="mt-3 text-[11px] leading-relaxed text-sage-800">
        References:{" "}
        <a
          className="underline underline-offset-3"
          href="https://www.ams.usda.gov/sites/default/files/media/Extracted_Honey_Standard%5B1%5D.pdf"
          target="_blank"
          rel="noreferrer"
        >
          USDA color classes and boundaries
        </a>
        {" · "}
        <a
          className="underline underline-offset-3"
          href="https://appalachianbeekeepers.com/wp-content/uploads/2020/02/PFund-Honey-Color-Guide-Pollination-Center-at-the-Robert-Mondavi-Institute-T-Smith.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Pfund reference poster
        </a>
      </p>
    </section>
  );
}
