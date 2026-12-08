import type { HoneySpecimen } from "../data/honeySpecimens";

function hexPoints(x: number, y: number, radius: number) {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (index * Math.PI) / 3 - Math.PI / 6;
    return `${x + radius * Math.cos(angle)},${y + radius * Math.sin(angle)}`;
  }).join(" ");
}

export function WaxCombMark({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x},${y}) scale(${scale})`}
      aria-hidden="true"
      data-hive-visual="wax-comb"
    >
      <ellipse cy="28" rx="38" ry="6" fill="#553819" opacity="0.12" />
      {[
        [0, 0],
        [-22, -13],
        [0, -26],
        [22, -13],
        [-22, 13],
        [0, 26],
        [22, 13],
      ].map(([cx, cy], index) => (
        <polygon
          key={index}
          points={hexPoints(cx, cy, 14)}
          fill={index % 3 === 0 ? "#F6DC93" : "#DFA746"}
          stroke="#8D5218"
          strokeWidth="2"
        />
      ))}
    </g>
  );
}

export function BotanicalBloom({ kind }: { kind: HoneySpecimen["flowerType"] }) {
  if (kind === "mixed") {
    return (
      <g aria-hidden="true" data-flower-type="mixed">
        <g transform="translate(-11, 2) scale(0.75)">
          <BotanicalBloom kind="citrus" />
        </g>
        <g transform="translate(13, -2) scale(0.8)">
          <BotanicalBloom kind="palmetto" />
        </g>
      </g>
    );
  }
  if (kind === "palmetto") {
    return (
      <g aria-hidden="true" data-flower-type="palmetto">
        <path
          d="M0,43 L0,-18 M0,6 L-18,-9 M0,-1 L15,-17 M0,15 L20,0 M0,24 L-21,8"
          fill="none"
          stroke="#687653"
          strokeWidth="1.6"
        />
        {[-75, -45, -15, 15, 45, 75].map((angle) => (
          <path
            key={angle}
            d="M0,30 L-3,11 L0,0 L3,11 Z"
            transform={`translate(-5,10) rotate(${angle}) scale(0.65)`}
            fill="#788D60"
            stroke="#556950"
            strokeWidth="0.7"
          />
        ))}
        {[
          [-18, -9],
          [-11, -3],
          [0, -18],
          [1, -9],
          [15, -17],
          [9, -9],
          [20, 0],
          [11, 6],
          [-21, 8],
          [-11, 16],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            {[0, 120, 240].map((angle) => (
              <ellipse
                key={angle}
                cy="-2"
                rx="2.7"
                ry="3.3"
                transform={`rotate(${angle})`}
                fill="#FFF6CC"
                stroke="#C5B47B"
                strokeWidth="0.5"
              />
            ))}
            <circle r="1.5" fill="#D6AC40" />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g aria-hidden="true" data-flower-type={kind}>
      <path d="M0,10 Q-3,29 0,43" fill="none" stroke="#556950" strokeWidth="2" />
      {kind === "clover" ? (
        <>
          <g transform="translate(0,28)">
            {[-55, 55, 180].map((angle) => (
              <ellipse
                key={angle}
                cy="-6"
                rx="4.5"
                ry="7"
                transform={`rotate(${angle})`}
                fill="#7E9864"
                stroke="#556950"
                strokeWidth="0.7"
              />
            ))}
          </g>
          <circle r="13" fill="#D5DAC0" />
          {Array.from({ length: 18 }, (_, index) => {
            const angle = index * 2.39996;
            const radius = Math.sqrt(index / 18) * 11;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <ellipse
                key={index}
                cx={x}
                cy={y}
                rx="2.8"
                ry="5.3"
                fill={index % 3 ? "#FFFDF8" : "#F1DDE1"}
                stroke="#B7AE96"
                strokeWidth="0.55"
                transform={`rotate(${index * 21} ${x} ${y})`}
              />
            );
          })}
        </>
      ) : kind === "citrus" ? (
        <>
          <path
            d="M0,29 Q12,9 22,16 Q18,33 0,29"
            fill="#556950"
            stroke="#313F2E"
            strokeWidth="0.8"
          />
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cy="-9"
              rx="5.8"
              ry="11"
              transform={`rotate(${angle})`}
              fill="#FFFDF8"
              stroke="#C3BEA9"
              strokeWidth="0.8"
            />
          ))}
          <circle r="4.6" fill="#E5AF3E" />
          {Array.from({ length: 10 }, (_, i) => (
            <circle
              key={i}
              cx={Math.cos((i * Math.PI) / 5) * 6}
              cy={Math.sin((i * Math.PI) / 5) * 6}
              r="1"
              fill="#B28428"
            />
          ))}
        </>
      ) : (
        <>
          <path
            d="M0,33 L-17,18 Q-19,32 -8,36 Z"
            fill="#7E9864"
            stroke="#556950"
            strokeWidth="0.8"
          />
          {[
            [-12, -3],
            [0, -12],
            [12, -1],
            [-4, 6],
            [11, 12],
          ].map(([x, y], index) => (
            <g key={index} transform={`translate(${x},${y})`}>
              <path d={`M${-x},${25 - y} L0,0`} fill="none" stroke="#9A705C" strokeWidth="0.8" />
              {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                  key={angle}
                  cy="-3"
                  rx="2.8"
                  ry="3.6"
                  transform={`rotate(${angle})`}
                  fill="#FFF7F5"
                  stroke="#DBBFC0"
                  strokeWidth="0.5"
                />
              ))}
              <circle r="1.5" fill="#B9A155" />
            </g>
          ))}
        </>
      )}
    </g>
  );
}
