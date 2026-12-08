import React from "react";

interface AtmosphereBackdropProps {
  reduceMotion: boolean;
  variant?: "archive" | "story" | "subtle";
  contained?: boolean;
}

const POLLEN_MOTES = [
  { left: "9%", top: "18%", size: 5, duration: "10s", delay: "0s" },
  { left: "21%", top: "62%", size: 4, duration: "12s", delay: "1.8s" },
  { left: "34%", top: "28%", size: 6, duration: "9.5s", delay: "0.6s" },
  { left: "48%", top: "14%", size: 4, duration: "11s", delay: "2.4s" },
  { left: "63%", top: "24%", size: 5, duration: "13s", delay: "1.1s" },
  { left: "77%", top: "54%", size: 6, duration: "10.5s", delay: "3.2s" },
  { left: "88%", top: "22%", size: 4, duration: "11.5s", delay: "0.9s" },
  { left: "15%", top: "80%", size: 5, duration: "12.5s", delay: "2.1s" },
  { left: "83%", top: "78%", size: 5, duration: "9.8s", delay: "1.4s" },
];

export const AtmosphereBackdrop: React.FC<AtmosphereBackdropProps> = ({
  reduceMotion,
  variant = "archive",
  contained = false,
}) => {
  const uid = React.useId().replace(/:/g, "");
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${contained ? "absolute" : "fixed"} inset-0 overflow-hidden z-0 select-none`}
    >
      {/* Warm sunlit radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === "archive"
              ? "radial-gradient(circle at 50% 24%, rgba(246, 220, 147, 0.36), rgba(246, 240, 226, 0.88) 58%, rgba(236, 226, 204, 0.96) 100%)"
              : "radial-gradient(circle at 50% 12%, rgba(246, 220, 147, 0.24), rgba(246, 240, 226, 0.94) 65%, rgba(239, 231, 213, 1) 100%)",
        }}
      />

      {/* Architectural honeycomb & hive sanctuary tessellation */}
      <svg className="absolute inset-0 w-full h-full opacity-70" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={`archive-hex-grid-${uid}`}
            width="64"
            height="110.85"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0 L64 18.475 L64 55.425 L32 73.9 L0 55.425 L0 18.475 Z M32 73.9 L32 110.85 M0 55.425 L-32 73.9 M64 55.425 L96 73.9"
              fill="none"
              stroke="#8A6B32"
              strokeWidth="0.85"
              strokeOpacity="0.18"
            />
          </pattern>
          <radialGradient id={`hex-fade-mask-${uid}`} cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="75%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0.08" />
          </radialGradient>
          <mask id={`hex-mask-${uid}`}>
            <rect width="100%" height="100%" fill={`url(#hex-fade-mask-${uid})`} />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#archive-hex-grid-${uid})`}
          mask={`url(#hex-mask-${uid})`}
        />
      </svg>

      {/* Layered muted botanical landscape horizon */}
      <svg
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-44 sm:h-56 opacity-45"
      >
        <path
          d="M0,224 C240,168 420,256 720,208 C1020,160 1210,232 1440,184 L1440,320 L0,320 Z"
          fill="#DCE3D5"
        />
        <path
          d="M0,258 C310,218 560,282 880,240 C1140,206 1310,252 1440,236 L1440,320 L0,320 Z"
          fill="#C7D3BE"
          fillOpacity="0.65"
        />
        <path
          d="M0,290 C360,266 740,304 1120,276 C1280,264 1380,280 1440,274 L1440,320 L0,320 Z"
          fill="#DFD0B0"
          fillOpacity="0.7"
        />
      </svg>

      {/* Gentle drifting pollen particles — static subtle specks if motion is reduced */}
      <div className="absolute inset-0">
        {POLLEN_MOTES.map((mote, index) => (
          <span
            key={index}
            className={`absolute rounded-full ${reduceMotion ? "opacity-25" : "pollen-particle"}`}
            style={
              {
                left: mote.left,
                top: mote.top,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                background:
                  "radial-gradient(circle, rgba(229,175,62,0.85) 0%, rgba(229,175,62,0.12) 75%)",
                "--pollen-duration": mote.duration,
                "--pollen-delay": mote.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};
