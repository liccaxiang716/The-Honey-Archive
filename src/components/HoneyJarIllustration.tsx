import React from "react";
import type { JarShape } from "../data/honeySpecimens";

interface HoneyJarIllustrationProps {
  archiveCode: string;
  monogram?: string;
  referenceSubline?: string;
  shape: JarShape;
  colorHex: string;
  colorSecondaryHex: string;
  colorShadowHex: string;
  backlight?: "daylight" | "candle" | "comb";
  isHovered?: boolean;
  size?: "sm" | "md" | "lg";
  reduceMotion?: boolean;
  showLidBee?: boolean;
}

export const HoneyJarIllustration: React.FC<HoneyJarIllustrationProps> = ({
  archiveCode,
  monogram,
  referenceSubline = "FLORAL VARIETY",
  shape,
  colorHex,
  colorSecondaryHex,
  colorShadowHex,
  backlight = "daylight",
  isHovered = false,
  size = "md",
  reduceMotion = false,
  showLidBee = false,
}) => {
  const uid = React.useId().replace(/:/g, "");
  const displayMark = monogram ?? archiveCode;

  const dimensions =
    size === "sm"
      ? "w-28 h-36"
      : size === "lg"
        ? "w-52 h-68 sm:w-60 sm:h-76"
        : "w-40 h-52 sm:w-44 sm:h-56";

  const glowOpacity =
    backlight === "candle" ? 0.55 : backlight === "comb" ? 0.42 : isHovered ? 0.38 : 0.2;

  // Clean apothecary glass honey jar with ribbed brushed-gold lid & museum monogram label
  const getVesselPaths = () => {
    if (shape === "hexagonal") {
      return {
        glassOuter:
          "M56 50 L144 50 L146 64 C154 71 158 80 158 92 L158 200 C158 212 146 220 132 220 L68 220 C54 220 42 212 42 200 L42 92 C42 80 46 71 54 64 Z",
        honeyFill:
          "M47 84 L153 84 L153 198 C153 208 143 214 130 214 L70 214 C57 214 47 208 47 198 Z",
        meniscusCx: 100,
        meniscusCy: 84,
        meniscusRx: 53,
        facetLineLeft: "M72 70 L72 212",
        facetLineRight: "M128 70 L128 212",
      };
    }
    if (shape === "cylinder") {
      return {
        glassOuter:
          "M58 50 L142 50 L144 64 C152 71 156 80 156 92 L156 201 C156 212 145 220 132 220 L68 220 C55 220 44 212 44 201 L44 92 C44 80 48 71 56 64 Z",
        honeyFill:
          "M49 82 L151 82 L151 199 C151 208 142 214 130 214 L70 214 C58 214 49 208 49 199 Z",
        meniscusCx: 100,
        meniscusCy: 82,
        meniscusRx: 51,
        facetLineLeft: "",
        facetLineRight: "",
      };
    }
    return {
      glassOuter:
        "M56 50 L144 50 L146 64 C154 71 158 80 158 92 L158 200 C158 212 146 220 132 220 L68 220 C54 220 42 212 42 200 L42 92 C42 80 46 71 54 64 Z",
      honeyFill: "M47 84 L153 84 L153 198 C153 208 143 214 130 214 L70 214 C57 214 47 208 47 198 Z",
      meniscusCx: 100,
      meniscusCy: 84,
      meniscusRx: 53,
      facetLineLeft: "",
      facetLineRight: "",
    };
  };

  const paths = getVesselPaths();

  return (
    <div
      className={`relative select-none ${dimensions} ${
        !reduceMotion ? "transition-transform duration-500 ease-out" : ""
      } ${isHovered && !reduceMotion ? "-translate-y-1.5" : ""}`}
    >
      <svg
        viewBox="0 0 200 245"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label={`Archived glass honey jar ${archiveCode}`}
      >
        <defs>
          <radialGradient id={`aura-${uid}`} cx="50%" cy="58%" r="50%">
            <stop
              offset="0%"
              stopColor={backlight === "candle" ? "#FFB84D" : colorSecondaryHex}
              stopOpacity={glowOpacity}
            />
            <stop offset="65%" stopColor={colorHex} stopOpacity={glowOpacity * 0.35} />
            <stop offset="100%" stopColor={colorHex} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`honey-body-${uid}`} x1="18%" y1="8%" x2="82%" y2="96%">
            <stop offset="0%" stopColor={colorSecondaryHex} />
            <stop offset="48%" stopColor={colorHex} />
            <stop offset="100%" stopColor={colorShadowHex} />
          </linearGradient>

          <radialGradient id={`honey-core-${uid}`} cx="44%" cy="46%" r="48%">
            <stop
              offset="0%"
              stopColor={backlight === "candle" ? "#FFF1C2" : colorSecondaryHex}
              stopOpacity={backlight === "candle" ? "0.85" : "0.58"}
            />
            <stop offset="100%" stopColor={colorHex} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`glass-sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>

          <linearGradient id={`gold-lid-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D6B778" />
            <stop offset="30%" stopColor="#EFE0B9" />
            <stop offset="72%" stopColor="#C7A35E" />
            <stop offset="100%" stopColor="#A98440" />
          </linearGradient>

          <pattern id={`comb-prism-${uid}`} width="18" height="15.6" patternUnits="userSpaceOnUse">
            <path
              d="M9 0 L18 5.2 L18 10.4 L9 15.6 L0 10.4 L0 5.2 Z"
              fill="none"
              stroke="#FFF6DB"
              strokeWidth="0.9"
              strokeOpacity="0.35"
            />
          </pattern>

          <clipPath id={`honey-clip-${uid}`}>
            <path d={paths.honeyFill} />
          </clipPath>
        </defs>

        {/* Ambient backlight halo */}
        <circle cx="100" cy="144" r="88" fill={`url(#aura-${uid})`} />

        {/* Cast shadow on archive plinth */}
        <ellipse cx="100" cy="225" rx="58" ry="9" fill="#1C1915" fillOpacity="0.14" />
        <ellipse cx="100" cy="224" rx="40" ry="5" fill="#1C1915" fillOpacity="0.18" />

        {/* Back glass tint */}
        <path
          d={paths.glassOuter}
          fill="#FAF5E8"
          fillOpacity="0.62"
          stroke="#2D2822"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />

        {/* Honey liquid volume */}
        <path d={paths.honeyFill} fill={`url(#honey-body-${uid})`} />
        <path d={paths.honeyFill} fill={`url(#honey-core-${uid})`} />

        {/* Internal honeycomb refraction pattern when comb lens is active or hovered */}
        {(backlight === "comb" || isHovered) && (
          <rect
            x="40"
            y="88"
            width="120"
            height="132"
            fill={`url(#comb-prism-${uid})`}
            opacity={backlight === "comb" ? 1 : 0.45}
            clipPath={`url(#honey-clip-${uid})`}
          />
        )}

        {/* Suspended natural pollen micro-specks */}
        <g clipPath={`url(#honey-clip-${uid})`} fill="#FFF8DF" fillOpacity="0.55">
          <circle cx="72" cy="128" r="1.4" />
          <circle cx="128" cy="136" r="1.1" />
          <circle cx="84" cy="182" r="1.6" />
          <circle cx="118" cy="192" r="1.2" />
          <circle cx="64" cy="162" r="1" />
          <circle cx="136" cy="168" r="1.5" />
        </g>

        {/* Liquid surface meniscus */}
        <ellipse
          cx={paths.meniscusCx}
          cy={paths.meniscusCy}
          rx={paths.meniscusRx}
          ry="6.5"
          fill={colorSecondaryHex}
          fillOpacity="0.88"
          stroke="#FFF9E6"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Hexagonal glass bevels if applicable */}
        {paths.facetLineLeft && (
          <>
            <path d={paths.facetLineLeft} stroke="#FFFDF7" strokeOpacity="0.38" strokeWidth="1.2" />
            <path
              d={paths.facetLineRight}
              stroke="#231F1A"
              strokeOpacity="0.14"
              strokeWidth="1.2"
            />
          </>
        )}

        {/* Glass specular highlight ribbons */}
        <path d={paths.glassOuter} fill={`url(#glass-sheen-${uid})`} />
        <path
          d="M54 96 L54 192"
          stroke="#FFFFFF"
          strokeOpacity="0.58"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M61 108 L61 172"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Archival paper label affixed to jar */}
        <g transform="translate(60, 112)">
          <rect
            x="0"
            y="0"
            width="80"
            height="68"
            rx="3.5"
            fill="#FFFDF8"
            stroke="#8C734B"
            strokeOpacity="0.36"
            strokeWidth="1"
          />
          <rect
            x="3.5"
            y="3.5"
            width="73"
            height="61"
            rx="2"
            fill="none"
            stroke="#C8AD7D"
            strokeOpacity="0.45"
            strokeWidth="0.75"
          />
          <text
            x="40"
            y="16.5"
            textAnchor="middle"
            fill="#7D6849"
            fontSize="5.4"
            fontWeight="600"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.16em"
          >
            BLOOM TO BITE
          </text>
          <text
            x="40"
            y="44"
            textAnchor="middle"
            fill="#3A2512"
            fontSize={displayMark.length <= 2 ? "25" : "12"}
            fontWeight="600"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            letterSpacing="0.02em"
          >
            {displayMark}
          </text>
          <text
            x="40"
            y="57.5"
            textAnchor="middle"
            fill="#8A7659"
            fontSize="5.3"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            letterSpacing="0.14em"
          >
            {referenceSubline}
          </text>
        </g>

        {/* Ribbed Brushed-Gold Apothecary Lid */}
        <g>
          <ellipse
            cx="100"
            cy="34"
            rx="47"
            ry="5.5"
            fill="#EFE1BD"
            stroke="#8B6B35"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <rect
            x="51"
            y="34"
            width="98"
            height="17"
            rx="5"
            fill={`url(#gold-lid-${uid})`}
            stroke="#7B5E2B"
            strokeOpacity="0.58"
            strokeWidth="1.2"
          />
          {/* Vertical knurled grip ticks across gold lid */}
          <g stroke="#7B5E2B" strokeOpacity="0.28" strokeWidth="1">
            {[60, 68, 76, 84, 92, 100, 108, 116, 124, 132, 140].map((lx) => (
              <line key={lx} x1={lx} y1="36.5" x2={lx} y2="48.5" />
            ))}
          </g>
          <line
            x1="56"
            y1="38"
            x2="144"
            y2="38"
            stroke="#FFF9EA"
            strokeOpacity="0.72"
            strokeWidth="1.3"
          />
          <line
            x1="57"
            y1="54"
            x2="143"
            y2="54"
            stroke="#553819"
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
        </g>

        {/* Optional Resting Natural-History Honeybee on Upper-Left Rim of Lid */}
        {showLidBee && (
          <g transform="translate(54, 24) rotate(-18)">
            <ellipse
              cx="-7"
              cy="-6"
              rx="10"
              ry="4.5"
              transform="rotate(-28 -7 -6)"
              fill="#FFFDF7"
              fillOpacity="0.92"
              stroke="#553819"
              strokeWidth="0.9"
            />
            <ellipse
              cx="4"
              cy="-7"
              rx="9"
              ry="4"
              transform="rotate(-12 4 -7)"
              fill="#FFFDF7"
              fillOpacity="0.82"
              stroke="#553819"
              strokeWidth="0.9"
            />
            <ellipse
              cx="0"
              cy="2"
              rx="9.5"
              ry="5"
              fill="#D99B38"
              stroke="#3A2512"
              strokeWidth="1.1"
            />
            <path
              d="M-3 -2.6 L-3 6.6 M2 -2.8 L2 6.8 M6 -1.5 L6 5.5"
              stroke="#3A2512"
              strokeWidth="1.6"
            />
            <circle cx="-10" cy="1.5" r="3.4" fill="#3A2512" />
          </g>
        )}

        {/* Outer glass crisp rim outline */}
        <path
          d={paths.glassOuter}
          fill="none"
          stroke="#553819"
          strokeOpacity="0.32"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
};
