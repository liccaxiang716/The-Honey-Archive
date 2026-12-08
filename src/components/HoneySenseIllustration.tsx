import { useId } from "react";
import type { HoneySpecimen, SensoryFacet } from "../data/honeySpecimens";
import { getFlavorImpressions, type FlavorMotif } from "../data/honeySenseNotes";
import { BotanicalBloom } from "./NaturalHistoryMarks";

function FlavorDrawing({ motif, specimen }: { motif: FlavorMotif; specimen: HoneySpecimen }) {
  if (motif === "flower")
    return (
      <g transform="translate(0,-12) scale(1.3)">
        <BotanicalBloom kind={specimen.flowerType} />
      </g>
    );
  if (motif === "vanilla")
    return (
      <g fill="none" strokeLinecap="round">
        <path d="M-24,23 Q-10,-18 20,-30 M-13,30 Q1,-6 29,-18" stroke="#5A3C27" strokeWidth="7" />
        <path d="M-24,23 Q-10,-18 20,-30" stroke="#A17A4B" strokeWidth="1.4" />
      </g>
    );
  if (motif === "butter")
    return (
      <g stroke="#B99045" strokeWidth="1.5">
        <path d="M-29,-5 L8,-15 L30,-3 L-8,10 Z" fill="#F8DF8C" />
        <path d="M-29,-5 L-8,10 L-8,28 L-29,12 Z" fill="#D8B85E" />
        <path d="M-8,10 L30,-3 L30,16 L-8,28 Z" fill="#ECCA72" />
      </g>
    );
  if (motif === "citrus")
    return (
      <g>
        <path
          d="M-30,-14 A34,34 0 0 0 30,-14 L0,-14Z"
          fill="#F3CB6A"
          stroke="#B68332"
          strokeWidth="2"
        />
        <path d="M-24,-12 A28,28 0 0 0 24,-12" fill="none" stroke="#FFF4C8" strokeWidth="5" />
        {[-45, 0, 45].map((angle) => (
          <path
            key={angle}
            d="M0,-11 L0,12"
            transform={`rotate(${angle} 0 -11)`}
            stroke="#FFF4C8"
            strokeWidth="2"
          />
        ))}
        <path d="M8,-27 Q22,-44 35,-30 Q23,-18 8,-27" fill="#78905B" />
      </g>
    );
  if (motif === "malt")
    return (
      <g fill="#C99B4D" stroke="#8A632E" strokeWidth="1.3">
        <path d="M0,33 L0,-33" fill="none" strokeWidth="2" />
        {[-22, -7, 8].map((y) => (
          <g key={y}>
            <ellipse cx="-8" cy={y} rx="5" ry="10" transform={`rotate(-32 -8 ${y})`} />
            <ellipse cx="8" cy={y + 4} rx="5" ry="10" transform={`rotate(32 8 ${y + 4})`} />
          </g>
        ))}
      </g>
    );
  if (motif === "fruit")
    return (
      <g>
        <path d="M-3,-16 Q4,-43 23,-36" fill="none" stroke="#616B42" strokeWidth="2.5" />
        <ellipse
          cx="-10"
          cy="8"
          rx="20"
          ry="25"
          fill="#755067"
          stroke="#52384B"
          strokeWidth="1.5"
        />
        <path d="M-10,-16 Q-2,7 -10,30" fill="none" stroke="#AD8295" strokeWidth="1.2" />
        <circle cx="20" cy="18" r="12" fill="#9C4852" stroke="#6F3540" />
        <path d="M20,6 Q15,-15 23,-36" fill="none" stroke="#616B42" strokeWidth="2" />
      </g>
    );
  const dark = motif === "molasses";
  return (
    <g>
      <path
        d="M0,-34 C-6,-19 -25,-2 -25,12 A25,25 0 0 0 25,12 C25,-2 6,-19 0,-34Z"
        fill={dark ? "#77421F" : specimen.colorHex}
        stroke={dark ? "#57321C" : specimen.colorShadowHex}
        strokeWidth="1.5"
      />
      <path
        d="M-12,1 Q-19,14 -10,21"
        fill="none"
        stroke={dark ? "#CD9C63" : specimen.colorSecondaryHex}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

export function HoneySenseIllustration({
  specimen,
  facet,
}: {
  specimen: HoneySpecimen;
  facet: SensoryFacet["id"];
}) {
  const uid = useId().replace(/:/g, "");
  const flavors = getFlavorImpressions(specimen);
  return (
    <svg
      viewBox="0 0 360 166"
      role="img"
      aria-label={`${specimen.name}: illustrated ${facet === "palate" ? `flavor impressions, ${flavors.map((item) => item.label).join(", ")}` : facet} note`}
      data-sense-visual={facet}
      className="h-40 w-full sm:h-44"
    >
      <defs>
        <linearGradient id={`${uid}-honey`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor={specimen.colorSecondaryHex} />
          <stop offset="0.55" stopColor={specimen.colorHex} />
          <stop offset="1" stopColor={specimen.colorShadowHex} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="356" height="162" rx="22" fill="#F5EEDB" />
      {facet === "sight" && (
        <>
          <ellipse cx="180" cy="144" rx="72" ry="8" fill="#BFA775" opacity="0.16" />
          <rect
            x="140"
            y="28"
            width="80"
            height="111"
            rx="18"
            fill={`url(#${uid}-honey)`}
            stroke="#8A6739"
            strokeWidth="1.5"
          />
          <path
            d="M151,48 L151,112 Q151,124 160,127"
            stroke="#FFF9E9"
            opacity="0.65"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="145" y="20" width="70" height="17" rx="6" fill="#A38555" />
          {[specimen.colorSecondaryHex, specimen.colorHex, specimen.colorShadowHex].map(
            (color, i) => (
              <circle
                key={color}
                cx={88 + i * 92}
                cy={i === 1 ? 146 : 87}
                r={i === 1 ? 0 : 15}
                fill={color}
                opacity="0.85"
              />
            ),
          )}
          <path
            d="M261,37 L261,61 M249,49 L273,49"
            stroke="#C8A65D"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
      {facet === "aroma" && (
        <>
          <ellipse cx="180" cy="139" rx="86" ry="9" fill="#BFA775" opacity="0.13" />
          <g transform="translate(180,86) scale(1.4)">
            <BotanicalBloom kind={specimen.flowerType} />
          </g>
          {[116, 180, 244].map((x, i) => (
            <path
              key={x}
              d={`M${x},73 C${x - 24},51 ${x + 20},39 ${x},18`}
              fill="none"
              stroke={i === 1 ? specimen.colorShadowHex : "#BCA16A"}
              opacity={i === 1 ? 0.6 : 0.35}
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
        </>
      )}
      {facet === "palate" &&
        flavors.map((item, i) => (
          <g key={item.motif} transform={`translate(${62 + i * 118},72)`}>
            <circle r="43" fill="#FFFDF6" stroke="#DFD1B1" />
            <g transform="scale(0.9)">
              <FlavorDrawing motif={item.motif} specimen={specimen} />
            </g>
            <text
              y="69"
              textAnchor="middle"
              fontFamily="Georgia,serif"
              fontSize="14"
              fill="#55412C"
            >
              {item.label}
            </text>
          </g>
        ))}
      {facet === "texture" && (
        <>
          <path d="M102,36 L177,50" stroke="#8C6842" strokeWidth="8" strokeLinecap="round" />
          <ellipse
            cx="186"
            cy="52"
            rx="23"
            ry="13"
            transform="rotate(11 186 52)"
            fill="#AF8250"
            stroke="#755432"
            strokeWidth="2"
          />
          <path
            d="M190,60 C176,89 207,99 188,126"
            stroke={`url(#${uid}-honey)`}
            strokeWidth="13"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M187,63 C178,88 200,102 186,122"
            stroke="#FFF0C3"
            strokeWidth="2"
            fill="none"
            opacity="0.7"
          />
          <ellipse cx="185" cy="137" rx="59" ry="11" fill={`url(#${uid}-honey)`} />
          {specimen.flowerType === "clover" &&
            [
              [246, 70],
              [265, 92],
              [247, 110],
            ].map(([x, y]) => (
              <path
                key={x + "-" + y}
                d={`M${x},${y - 5} l5,5 -5,5 -5,-5Z`}
                fill="#FFF6DA"
                stroke="#BAA376"
              />
            ))}
        </>
      )}
      {facet === "finish" && (
        <>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${52 + i * 18},${72 + i * 15} C135,${25 + i * 16} 218,${133 - i * 5} 306,${64 + i * 8}`}
              stroke={specimen.colorHex}
              opacity={0.52 - i * 0.11}
              strokeWidth={7 - i}
              fill="none"
              strokeLinecap="round"
            />
          ))}
          <g transform="translate(291,71) scale(0.63)">
            <FlavorDrawing
              motif={specimen.flowerType === "buckwheat" ? "molasses" : "flower"}
              specimen={specimen}
            />
          </g>
        </>
      )}
    </svg>
  );
}
