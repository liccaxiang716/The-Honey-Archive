import { publicAsset } from "../lib/publicAsset";
import React, { useState } from "react";
import { Droplets, Flame, Grid, Sun } from "lucide-react";
import type { HoneySpecimen } from "../data/honeySpecimens";
import { HoneyJarIllustration } from "./HoneyJarIllustration";

interface HoneyTextureVisualProps {
  specimen: HoneySpecimen;
  combMacroUrl?: string;
  reduceMotion: boolean;
}

type TextureMode = "pour" | "comb" | "vessel";

export const HoneyTextureVisual: React.FC<HoneyTextureVisualProps> = ({
  specimen,
  combMacroUrl = publicAsset("/images/honey/photo-1773957949187-c7e9b989bcbf.jpg"),
  reduceMotion,
}) => {
  const [mode, setMode] = useState<TextureMode>("pour");
  const [backlight, setBacklight] = useState<"daylight" | "candle" | "comb">("daylight");
  const uid = React.useId().replace(/:/g, "");

  // Drawing parameters control the illustrated liquid ribbon; they are not viscosity readings.
  const ribbonWidth = 5 + specimen.illustratedBodyLevel * 2.2;

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-ink-900/15 bg-gradient-to-b from-cream-50 via-cream-100 to-cream-200/80 p-5 shadow-sm sm:p-6">
      <div>
        {/* Top Lens Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-700">
            Visual Texture & Light Studio
          </span>

          <div
            role="group"
            aria-label="Texture visual view"
            className="inline-flex rounded-full border border-ink-900/15 bg-cream-50 p-0.5 text-xs"
          >
            {(
              [
                { id: "pour", label: "Pour & Ribbon" },
                { id: "comb", label: "Cut Comb" },
                { id: "vessel", label: "Backlit Jar" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                aria-pressed={mode === tab.id}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  mode === tab.id ? "bg-ink-900 text-cream-50" : "text-ink-700 hover:text-ink-950"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 1. POUR & RIBBON TEXTURE MODE (Default — high tactile visual) */}
        {mode === "pour" && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
            {/* Macro Honey Texture Photo */}
            <div className="relative overflow-hidden rounded-2xl border border-ink-900/12 bg-ink-950 aspect-[16/11] sm:col-span-7 sm:aspect-auto sm:min-h-64">
              <img
                src={specimen.honeyMacroUrl}
                alt={specimen.honeyMacroAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/35 to-transparent p-3.5 text-cream-50">
                <span className="font-mono text-[10px] uppercase tracking-widest text-honey-200">
                  Surface & Flow
                </span>
                <p className="mt-0.5 text-xs font-medium text-cream-50">
                  {specimen.viscosityLabel} · {specimen.colorName}
                </p>
              </div>
            </div>

            {/* Live Optical Dipper Ribbon & Viscosity Study */}
            <div className="flex flex-col items-center justify-between rounded-2xl border border-ink-900/12 bg-cream-50/95 p-3.5 sm:col-span-5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-600">
                Ribbon Fold
              </span>

              <svg
                viewBox="0 0 150 175"
                className="h-40 w-36 overflow-visible"
                role="img"
                aria-label={`${specimen.viscosityLabel} honey ribbon pouring from wooden dipper`}
              >
                <defs>
                  <linearGradient id={`ribbon-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={specimen.colorSecondaryHex} />
                    <stop offset="52%" stopColor={specimen.colorHex} />
                    <stop offset="100%" stopColor={specimen.colorShadowHex} />
                  </linearGradient>
                </defs>

                {/* Wooden Honey Dipper Head & Handle */}
                <line
                  x1="12"
                  y1="12"
                  x2="72"
                  y2="34"
                  stroke="#7C5634"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <g transform="translate(78, 36) rotate(20)">
                  {[-10, -5, 0, 5, 10].map((offset, idx) => (
                    <ellipse
                      key={idx}
                      cx={offset}
                      cy="0"
                      rx="4.2"
                      ry={12 - Math.abs(offset) * 0.35}
                      fill="#9C6F44"
                      stroke="#5A3C20"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Honey coating dipper grooves */}
                  <ellipse
                    cx="2"
                    cy="3"
                    rx="14"
                    ry="10"
                    fill={`url(#ribbon-${uid})`}
                    fillOpacity="0.88"
                  />
                </g>

                {/* Viscous Flowing Honey Stream & Coiled Pool */}
                <g className={reduceMotion ? "" : "honey-ribbon-motion"}>
                  <path
                    d={`M 78 46 C 77 84, 83 114, 75 144`}
                    fill="none"
                    stroke={`url(#ribbon-${uid})`}
                    strokeWidth={ribbonWidth}
                    strokeLinecap="round"
                  />
                  {/* Specular highlight down the honey stream */}
                  <path
                    d="M 76 50 C 75 84, 81 112, 74 140"
                    fill="none"
                    stroke="#FFFDF4"
                    strokeOpacity="0.65"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Layered ribbon folds pooling at base */}
                <ellipse
                  cx="76"
                  cy="154"
                  rx={26 + specimen.illustratedBodyLevel * 3}
                  ry={8 + specimen.illustratedBodyLevel * 0.8}
                  fill={`url(#ribbon-${uid})`}
                />
                <ellipse
                  cx="76"
                  cy="148"
                  rx={17 + specimen.illustratedBodyLevel * 2}
                  ry="5.5"
                  fill={specimen.colorSecondaryHex}
                  fillOpacity="0.8"
                />
                <path
                  d="M 58 148 Q 76 143 94 148"
                  fill="none"
                  stroke="#FFFDF4"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="w-full border-t border-ink-900/10 pt-3 text-xs leading-relaxed text-ink-700">
                <p className="font-semibold text-ink-900">{specimen.viscosityLabel}</p>
                <p className="mt-1">
                  Observe flow, coating and crystals in your own sample. The liquid ribbon is an
                  illustration.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. CUT HONEYCOMB TEXTURE MODE */}
        {mode === "comb" && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-ink-900/12 bg-ink-950">
            <div className="relative aspect-[16/10]">
              <img
                src={combMacroUrl}
                alt="Close-up of hexagonal wax honeycomb glistening with ripened honey"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/88 via-ink-950/35 to-transparent p-4 text-cream-50">
                <p className="font-mono text-[10px] uppercase tracking-widest text-honey-200">
                  Wax & Cell Structure
                </p>
                <p className="mt-0.5 text-xs text-cream-50">
                  Six-sided beeswax cells hold ripened honey until uncapped—giving raw harvests fine
                  suspended pollen and warm wax sheen.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. BACKLIT OPTICAL VESSEL MODE */}
        {mode === "vessel" && (
          <div
            className={`mt-4 flex flex-col items-center justify-center rounded-2xl border border-ink-900/10 py-5 px-4 transition-colors ${
              backlight === "candle"
                ? "bg-[#261D14] text-cream-50"
                : backlight === "comb"
                  ? "bg-[#F3E5C0] text-ink-950"
                  : "bg-cream-50/90 text-ink-950"
            }`}
          >
            <HoneyJarIllustration
              archiveCode={specimen.archiveCode}
              monogram={specimen.monogram}
              referenceSubline={specimen.referenceSubline}
              shape={specimen.jarShape}
              colorHex={specimen.colorHex}
              colorSecondaryHex={specimen.colorSecondaryHex}
              colorShadowHex={specimen.colorShadowHex}
              backlight={backlight}
              size="md"
              reduceMotion={reduceMotion}
              showLidBee={specimen.storyType === "complete"}
            />

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={() => setBacklight("daylight")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  backlight === "daylight"
                    ? "bg-honey-400 text-ink-950 font-semibold"
                    : backlight === "candle"
                      ? "bg-cream-50/15 text-cream-50 hover:bg-cream-50/25"
                      : "bg-ink-900/8 text-ink-800 hover:bg-ink-900/15"
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Daylight</span>
              </button>
              <button
                type="button"
                onClick={() => setBacklight("candle")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  backlight === "candle"
                    ? "bg-honey-400 text-ink-950 font-semibold"
                    : "bg-ink-900/8 text-ink-800 hover:bg-ink-900/15"
                }`}
              >
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Warm Glow</span>
              </button>
              <button
                type="button"
                onClick={() => setBacklight("comb")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  backlight === "comb"
                    ? "bg-honey-400 text-ink-950 font-semibold"
                    : backlight === "candle"
                      ? "bg-cream-50/15 text-cream-50 hover:bg-cream-50/25"
                      : "bg-ink-900/8 text-ink-800 hover:bg-ink-900/15"
                }`}
              >
                <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Comb Lens</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 rounded-2xl border border-ink-900/10 bg-cream-50/90 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink-900">
          <span
            className="h-3 w-3 rounded-full border border-ink-900/25"
            style={{ backgroundColor: specimen.colorHex }}
            aria-hidden="true"
          />
          {specimen.colorName}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-ink-700">
          Illustrated appearance. Use the Pfund guide below when examining a physical honey sample.
        </p>
      </div>
    </div>
  );
};
