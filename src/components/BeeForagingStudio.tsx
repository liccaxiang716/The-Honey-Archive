import { BotanicalBloom, WaxCombMark } from "./NaturalHistoryMarks";
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Droplets,
  FastForward,
  Flower2,
  Hexagon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Wind,
} from "lucide-react";
import type { FlightWaypoint, HoneySpecimen } from "../data/honeySpecimens";

export type BeeStudioLens = "flight" | "comb";
type CellStage = "empty" | "nectar" | "ripe" | "capped";

export interface CombLabStats {
  moisturePct: number;
  nectarOrBetterCount: number;
  ripeOrCappedCount: number;
  cappedCount: number;
  totalCells: number;
}

export interface ForagingFieldStats {
  sampledCount: number;
  totalBlooms: number;
  nectarPct: number;
  waggleActive: boolean;
  lastSampledLabel: string | null;
}

interface BeeForagingStudioProps {
  specimen: HoneySpecimen;
  waypoints: FlightWaypoint[];
  activeWaypointIdx: number;
  onWaypointChange: (idx: number) => void;
  studioLens: BeeStudioLens;
  onStudioLensChange: (lens: BeeStudioLens) => void;
  onCombStatsChange?: (stats: CombLabStats) => void;
  onForagingStatsChange?: (stats: ForagingFieldStats) => void;
  reduceMotion: boolean;
}

interface Point {
  x: number;
  y: number;
}

interface CubicSegment {
  p0: Point;
  c1: Point;
  c2: Point;
  p1: Point;
}

interface MeadowBloom {
  id: string;
  label: string;
  patchLabel: string;
  note: string;
  x: number;
  y: number;
  petalColor: string;
  centerColor: string;
  dropletColor: string;
  waypointIdx: number;
  variant: "buttercup" | "daisy" | "clover" | "bell";
}

const MEADOW_BLOOMS: MeadowBloom[] = [
  {
    id: "bloom-sunlit-gold",
    label: "White clover head",
    patchLabel: "Sunlit Drift",
    note: "Visit the small florets within a white clover flower head.",
    x: 288,
    y: 102,
    petalColor: "#F2BE49",
    centerColor: "#9A5412",
    dropletColor: "#F4C95D",
    waypointIdx: 1,
    variant: "buttercup",
  },
  {
    id: "bloom-margin-daisy",
    label: "White clover cluster",
    patchLabel: "Upper Margin",
    note: "Each head offers several small flowers for the forager to visit.",
    x: 374,
    y: 78,
    petalColor: "#FFFDF6",
    centerColor: "#D89222",
    dropletColor: "#F8E39C",
    waypointIdx: 1,
    variant: "daisy",
  },
  {
    id: "bloom-lowland-clover",
    label: "White clover florets",
    patchLabel: "Moisture Basin",
    note: "The round flower head is made up of many individual florets.",
    x: 392,
    y: 146,
    petalColor: "#F6EFE0",
    centerColor: "#B79E6B",
    dropletColor: "#ECD487",
    waypointIdx: 1,
    variant: "clover",
  },
  {
    id: "bloom-hedgerow-bell",
    label: "White clover beside the grass",
    patchLabel: "Hedgerow Arc",
    note: "Pollen can travel on the bee’s body while nectar is carried in its crop.",
    x: 562,
    y: 132,
    petalColor: "#A58CC4",
    centerColor: "#6B508D",
    dropletColor: "#DFB87C",
    waypointIdx: 2,
    variant: "bell",
  },
  {
    id: "bloom-rose-clover",
    label: "Pink-tinged white clover",
    patchLabel: "Border Strip",
    note: "White clover flowers can carry a faint pink tint.",
    x: 654,
    y: 140,
    petalColor: "#E494A6",
    centerColor: "#B2566B",
    dropletColor: "#E8AD58",
    waypointIdx: 2,
    variant: "clover",
  },
  {
    id: "bloom-windbreak-shrub",
    label: "Sheltered white clover",
    patchLabel: "Windbreak Edge",
    note: "Return to the colony and follow the nectar into wax comb.",
    x: 638,
    y: 208,
    petalColor: "#FBE9ED",
    centerColor: "#D38D2C",
    dropletColor: "#E2A642",
    waypointIdx: 2,
    variant: "buttercup",
  },
];

const ROUTE_SEGMENTS: CubicSegment[] = [
  {
    p0: { x: 130, y: 235 },
    c1: { x: 185, y: 135 },
    c2: { x: 255, y: 105 },
    p1: { x: 345, y: 115 },
  },
  {
    p0: { x: 345, y: 115 },
    c1: { x: 445, y: 88 },
    c2: { x: 535, y: 108 },
    p1: { x: 615, y: 165 },
  },
  {
    p0: { x: 615, y: 165 },
    c1: { x: 580, y: 248 },
    c2: { x: 492, y: 288 },
    p1: { x: 390, y: 285 },
  },
  {
    p0: { x: 390, y: 285 },
    c1: { x: 285, y: 292 },
    c2: { x: 195, y: 274 },
    p1: { x: 130, y: 235 },
  },
];

// 7-cell honeycomb rosette centered at (370, 178) for Inside the Comb studio
const HEX_R = 43;
const HEX_DX = Math.sqrt(3) * HEX_R;
const HEX_DY = 1.5 * HEX_R;
const COMB_HERO_CELLS = [
  { id: "cell-center", cx: 370, cy: 178, label: "Center cell" },
  { id: "cell-nw", cx: 370 - HEX_DX / 2, cy: 178 - HEX_DY, label: "Upper-left cell" },
  { id: "cell-ne", cx: 370 + HEX_DX / 2, cy: 178 - HEX_DY, label: "Upper-right cell" },
  { id: "cell-w", cx: 370 - HEX_DX, cy: 178, label: "Left cell" },
  { id: "cell-e", cx: 370 + HEX_DX, cy: 178, label: "Right cell" },
  { id: "cell-sw", cx: 370 - HEX_DX / 2, cy: 178 + HEX_DY, label: "Lower-left cell" },
  { id: "cell-se", cx: 370 + HEX_DX / 2, cy: 178 + HEX_DY, label: "Lower-right cell" },
];

// Subtle background comb cells framing the 7 interactive hero cells
const COMB_BACKDROP_CELLS = [
  { cx: 370 - HEX_DX * 1.5, cy: 178 - HEX_DY },
  { cx: 370 + HEX_DX * 1.5, cy: 178 - HEX_DY },
  { cx: 370 - HEX_DX * 2, cy: 178 },
  { cx: 370 + HEX_DX * 2, cy: 178 },
  { cx: 370 - HEX_DX * 1.5, cy: 178 + HEX_DY },
  { cx: 370 + HEX_DX * 1.5, cy: 178 + HEX_DY },
];

function hexPolygonPoints(cx: number, cy: number, r: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function evalCubicPoint(seg: CubicSegment, t: number): Point {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * seg.p0.x + 3 * uu * t * seg.c1.x + 3 * u * tt * seg.c2.x + ttt * seg.p1.x,
    y: uuu * seg.p0.y + 3 * uu * t * seg.c1.y + 3 * u * tt * seg.c2.y + ttt * seg.p1.y,
  };
}

function evalCubicAngle(seg: CubicSegment, t: number): number {
  const u = 1 - t;
  const dx =
    3 * u * u * (seg.c1.x - seg.p0.x) +
    6 * u * t * (seg.c2.x - seg.c1.x) +
    3 * t * t * (seg.p1.x - seg.c2.x);
  const dy =
    3 * u * u * (seg.c1.y - seg.p0.y) +
    6 * u * t * (seg.c2.y - seg.c1.y) +
    3 * t * t * (seg.p1.y - seg.c2.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI + 90;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function shortestAngleLerp(startDeg: number, endDeg: number, t: number): number {
  const delta = ((((endDeg - startDeg) % 360) + 540) % 360) - 180;
  return startDeg + delta * t;
}

export const BeeForagingStudio: React.FC<BeeForagingStudioProps> = ({
  specimen,
  waypoints,
  activeWaypointIdx,
  onWaypointChange,
  studioLens,
  onStudioLensChange,
  onCombStatsChange,
  onForagingStatsChange,
  reduceMotion,
}) => {
  const uid = useId().replace(/:/g, "");
  const flightRafRef = useRef<number | null>(null);
  const waggleRafRef = useRef<number | null>(null);
  const fanTimerRef = useRef<number | null>(null);

  // Flight map state
  const [revealedUpToIdx, setRevealedUpToIdx] = useState<number>(0);
  const [sampledBloomIds, setSampledBloomIds] = useState<string[]>([]);
  const [activeBloomId, setActiveBloomId] = useState<string | null>(null);
  const [isPlayingFlight, setIsPlayingFlight] = useState<boolean>(false);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [waggleActive, setWaggleActive] = useState<boolean>(false);
  const [beePose, setBeePose] = useState<{ x: number; y: number; angle: number }>({
    x: waypoints[0]?.x ?? 130,
    y: waypoints[0]?.y ?? 235,
    angle: 48,
  });
  const beePoseRef = useRef(beePose);
  beePoseRef.current = beePose;

  // Inside the Comb state: 7 cells
  const [cellStages, setCellStages] = useState<CellStage[]>([
    "nectar",
    "nectar",
    "nectar",
    "empty",
    "empty",
    "empty",
    "empty",
  ]);
  const [isFanning, setIsFanning] = useState<boolean>(false);

  // Cancel active RAFs on unmount
  useEffect(() => {
    return () => {
      if (flightRafRef.current !== null) cancelAnimationFrame(flightRafRef.current);
      if (waggleRafRef.current !== null) cancelAnimationFrame(waggleRafRef.current);
      if (fanTimerRef.current !== null) window.clearTimeout(fanTimerRef.current);
    };
  }, []);

  // Stop continuous animations immediately if reduceMotion is enabled or lens changes
  useEffect(() => {
    if (reduceMotion) {
      if (flightRafRef.current !== null) {
        cancelAnimationFrame(flightRafRef.current);
        flightRafRef.current = null;
      }
      if (waggleRafRef.current !== null) {
        cancelAnimationFrame(waggleRafRef.current);
        waggleRafRef.current = null;
      }
      setIsFlying(false);
      setIsPlayingFlight(false);
      setIsFanning(false);
    }
  }, [reduceMotion]);

  // Waggle figure-eight animation around the hive compass when waggleActive && !reduceMotion
  useEffect(() => {
    if (!waggleActive || studioLens !== "flight") {
      if (waggleRafRef.current !== null) {
        cancelAnimationFrame(waggleRafRef.current);
        waggleRafRef.current = null;
      }
      return;
    }

    if (flightRafRef.current !== null) {
      cancelAnimationFrame(flightRafRef.current);
      flightRafRef.current = null;
    }
    setIsPlayingFlight(false);

    // Center of waggle diagram near Hive Alcove: (178, 212), oriented at -32deg toward Sunlit Drift
    const cx = 176;
    const cy = 212;
    const axisRad = (-32 * Math.PI) / 180;

    if (reduceMotion) {
      setBeePose({ x: cx, y: cy, angle: 58 });
      return;
    }

    setIsFlying(true);
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = (now - start) / 1000;
      const theta = elapsed * 2.8;
      // Lemniscate figure-eight in local coordinates
      const localX = Math.sin(theta) * 24;
      const localY = Math.sin(theta * 2) * 11;
      // Subtle abdomen waggle shimmer near center crossing
      const waggleShimmer = Math.abs(Math.cos(theta)) > 0.72 ? Math.sin(elapsed * 42) * 7 : 0;

      const rx = localX * Math.cos(axisRad) - localY * Math.sin(axisRad);
      const ry = localX * Math.sin(axisRad) + localY * Math.cos(axisRad);

      const dLocalX = Math.cos(theta) * 24;
      const dLocalY = Math.cos(theta * 2) * 22;
      const dx = dLocalX * Math.cos(axisRad) - dLocalY * Math.sin(axisRad);
      const dy = dLocalX * Math.sin(axisRad) + dLocalY * Math.cos(axisRad);
      const heading = (Math.atan2(dy, dx) * 180) / Math.PI + 90 + waggleShimmer;

      setBeePose({ x: cx + rx, y: cy + ry, angle: heading });
      waggleRafRef.current = requestAnimationFrame(step);
    };

    waggleRafRef.current = requestAnimationFrame(step);
    return () => {
      if (waggleRafRef.current !== null) {
        cancelAnimationFrame(waggleRafRef.current);
        waggleRafRef.current = null;
      }
      setIsFlying(false);
    };
  }, [waggleActive, studioLens, reduceMotion]);

  // Smooth curved flight to any point (x, y) or along a specific route segment
  const flyBeeToPoint = useCallback(
    (target: Point, targetEndAngle?: number, onArrive?: () => void) => {
      if (flightRafRef.current !== null) {
        cancelAnimationFrame(flightRafRef.current);
        flightRafRef.current = null;
      }
      setWaggleActive(false);

      const start = beePoseRef.current;
      const dist = Math.hypot(target.x - start.x, target.y - start.y);

      if (reduceMotion || dist < 4) {
        const directAngle =
          targetEndAngle ??
          (dist >= 1
            ? (Math.atan2(target.y - start.y, target.x - start.x) * 180) / Math.PI + 90
            : start.angle);
        setBeePose({ x: target.x, y: target.y, angle: directAngle });
        setIsFlying(false);
        onArrive?.();
        return;
      }

      // Curved quadratic arc with gentle natural lift perpendicular to travel line
      const midX = (start.x + target.x) * 0.5;
      const midY = (start.y + target.y) * 0.5;
      const nx = -(target.y - start.y) / dist;
      const ny = (target.x - start.x) / dist;
      const arcLift = Math.min(44, dist * 0.18) * (target.x >= start.x ? 1 : -1);
      const ctrl = { x: midX + nx * arcLift, y: midY + ny * arcLift - 12 };

      const durationMs = Math.min(820, Math.max(420, dist * 2.1));
      const t0 = performance.now();
      setIsFlying(true);

      const tick = (now: number) => {
        const raw = Math.min(1, (now - t0) / durationMs);
        const t = easeInOutCubic(raw);
        const u = 1 - t;

        const x = u * u * start.x + 2 * u * t * ctrl.x + t * t * target.x;
        const y = u * u * start.y + 2 * u * t * ctrl.y + t * t * target.y;
        const dx = 2 * u * (ctrl.x - start.x) + 2 * t * (target.x - ctrl.x);
        const dy = 2 * u * (ctrl.y - start.y) + 2 * t * (target.y - ctrl.y);
        const tangentDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const angle =
          raw > 0.85 && targetEndAngle !== undefined
            ? shortestAngleLerp(tangentDeg, targetEndAngle, (raw - 0.85) / 0.15)
            : tangentDeg;

        setBeePose({ x, y, angle });

        if (raw < 1) {
          flightRafRef.current = requestAnimationFrame(tick);
        } else {
          flightRafRef.current = null;
          setIsFlying(false);
          onArrive?.();
        }
      };

      flightRafRef.current = requestAnimationFrame(tick);
    },
    [reduceMotion],
  );

  // Fly along exact cubic Bezier route segment when stepping sequentially
  const flyAlongRouteSegment = useCallback(
    (segIdx: number, onArrive?: () => void) => {
      const seg = ROUTE_SEGMENTS[segIdx];
      if (!seg) return;
      if (flightRafRef.current !== null) {
        cancelAnimationFrame(flightRafRef.current);
        flightRafRef.current = null;
      }
      setWaggleActive(false);

      if (reduceMotion) {
        setBeePose({
          x: seg.p1.x,
          y: seg.p1.y,
          angle: evalCubicAngle(seg, 0.98),
        });
        setIsFlying(false);
        onArrive?.();
        return;
      }

      const durationMs = 780;
      const t0 = performance.now();
      setIsFlying(true);

      const tick = (now: number) => {
        const raw = Math.min(1, (now - t0) / durationMs);
        const t = easeInOutCubic(raw);
        const pt = evalCubicPoint(seg, t);
        const angle = evalCubicAngle(seg, Math.min(0.99, Math.max(0.01, t)));
        setBeePose({ x: pt.x, y: pt.y, angle });

        if (raw < 1) {
          flightRafRef.current = requestAnimationFrame(tick);
        } else {
          flightRafRef.current = null;
          setIsFlying(false);
          onArrive?.();
        }
      };

      flightRafRef.current = requestAnimationFrame(tick);
    },
    [reduceMotion],
  );

  // Ensure gathered nectar also seeds empty comb cells when entering Inside the Comb
  const syncNectarIntoComb = useCallback((bloomCount: number) => {
    if (bloomCount <= 0) return;
    setCellStages((prev) => {
      const desiredFilled = Math.min(7, Math.max(3, bloomCount + 1));
      let currentNonEmpty = prev.filter((s) => s !== "empty").length;
      if (currentNonEmpty >= desiredFilled) return prev;
      return prev.map((stage) => {
        if (stage === "empty" && currentNonEmpty < desiredFilled) {
          currentNonEmpty += 1;
          return "nectar";
        }
        return stage;
      });
    });
  }, []);

  // Sample blooms associated with a waypoint so guided navigation also fills nectar/pollen
  const markPatchSampledForWaypoint = useCallback(
    (idx: number) => {
      if (idx === 1) {
        setSampledBloomIds((prev) => {
          const next = new Set(prev);
          next.add("bloom-sunlit-gold");
          next.add("bloom-margin-daisy");
          syncNectarIntoComb(next.size);
          return Array.from(next);
        });
      } else if (idx === 2) {
        setSampledBloomIds((prev) => {
          const next = new Set(prev);
          next.add("bloom-hedgerow-bell");
          next.add("bloom-rose-clover");
          syncNectarIntoComb(next.size);
          return Array.from(next);
        });
      } else if (idx === 3) {
        setSampledBloomIds((prev) => {
          const next = new Set(prev);
          if (next.size < 4) {
            next.add("bloom-sunlit-gold");
            next.add("bloom-lowland-clover");
            next.add("bloom-hedgerow-bell");
            next.add("bloom-rose-clover");
          }
          syncNectarIntoComb(next.size);
          return Array.from(next);
        });
      }
    },
    [syncNectarIntoComb],
  );

  const handleSelectWaypoint = useCallback(
    (idx: number, fromAutoPlay = false) => {
      if (!fromAutoPlay) setIsPlayingFlight(false);
      setActiveBloomId(null);
      const prevIdx = activeWaypointIdx;
      onWaypointChange(idx);
      setRevealedUpToIdx((prev) => Math.max(prev, idx));
      markPatchSampledForWaypoint(idx);

      const targetWp = waypoints[idx];
      if (!targetWp) return;

      // Use exact Bezier leg when stepping forward 1 stop
      if (idx === prevIdx + 1 && ROUTE_SEGMENTS[prevIdx]) {
        flyAlongRouteSegment(prevIdx);
      } else if (prevIdx === 3 && idx === 0 && ROUTE_SEGMENTS[3]) {
        flyAlongRouteSegment(3);
      } else {
        flyBeeToPoint({ x: targetWp.x, y: targetWp.y });
      }
    },
    [
      activeWaypointIdx,
      flyAlongRouteSegment,
      flyBeeToPoint,
      markPatchSampledForWaypoint,
      onWaypointChange,
      waypoints,
    ],
  );

  const handleClickBloom = (bloom: MeadowBloom) => {
    setIsPlayingFlight(false);
    setActiveBloomId(bloom.id);
    setSampledBloomIds((prev) => {
      const next = prev.includes(bloom.id) ? prev : [...prev, bloom.id];
      syncNectarIntoComb(next.length);
      return next;
    });
    setRevealedUpToIdx((prev) => Math.max(prev, bloom.waypointIdx));
    if (activeWaypointIdx !== bloom.waypointIdx) {
      onWaypointChange(bloom.waypointIdx);
    }
    flyBeeToPoint({ x: bloom.x, y: bloom.y });
  };

  // Allow free-piloting the bee anywhere across the meadow canvas on click
  const handleMeadowCanvasClick = (event: React.MouseEvent<SVGSVGElement>) => {
    if ((event.target as Element).closest('[role="button"]')) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const svgX = Math.max(28, Math.min(712, ((event.clientX - rect.left) / rect.width) * 740));
    const svgY = Math.max(28, Math.min(338, ((event.clientY - rect.top) / rect.height) * 365));

    // Snap to a nearby wildflower if clicked right beside one
    const nearbyBloom = MEADOW_BLOOMS.find((b) => Math.hypot(b.x - svgX, b.y - svgY) <= 34);
    if (nearbyBloom) {
      handleClickBloom(nearbyBloom);
      return;
    }

    setIsPlayingFlight(false);
    setActiveBloomId(null);
    flyBeeToPoint({ x: svgX, y: svgY });
  };

  const handleSkipFullRoute = () => {
    setIsPlayingFlight(false);
    setWaggleActive(false);
    const allIds = MEADOW_BLOOMS.map((b) => b.id);
    setSampledBloomIds(allIds);
    syncNectarIntoComb(allIds.length);
    setRevealedUpToIdx(waypoints.length - 1);
    const lastIdx = waypoints.length - 1;
    onWaypointChange(lastIdx);
    const lastWp = waypoints[lastIdx] ?? { x: 390, y: 285 };
    setBeePose({ x: lastWp.x, y: lastWp.y, angle: -82 });
  };

  const handleTogglePlayFlight = () => {
    if (reduceMotion) {
      handleSkipFullRoute();
      return;
    }
    setWaggleActive(false);
    if (isPlayingFlight) {
      setIsPlayingFlight(false);
    } else {
      if (activeWaypointIdx >= waypoints.length - 1) {
        setActiveBloomId(null);
        onWaypointChange(0);
        setRevealedUpToIdx(0);
        const wp0 = waypoints[0] ?? { x: 130, y: 235 };
        setBeePose({ x: wp0.x, y: wp0.y, angle: 48 });
      }
      setIsPlayingFlight(true);
    }
  };

  // Guided flight playback timer
  useEffect(() => {
    if (!isPlayingFlight || reduceMotion || studioLens !== "flight") return;
    const delay = activeWaypointIdx === 0 && revealedUpToIdx === 0 ? 360 : 1650;
    const timer = window.setTimeout(() => {
      if (activeWaypointIdx < waypoints.length - 1) {
        handleSelectWaypoint(activeWaypointIdx + 1, true);
      } else {
        setIsPlayingFlight(false);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [
    isPlayingFlight,
    reduceMotion,
    studioLens,
    activeWaypointIdx,
    revealedUpToIdx,
    waypoints.length,
    handleSelectWaypoint,
  ]);

  // Trigger short fanning animation burst
  const triggerFanBurst = useCallback(() => {
    if (reduceMotion) return;
    setIsFanning(true);
    if (fanTimerRef.current !== null) window.clearTimeout(fanTimerRef.current);
    fanTimerRef.current = window.setTimeout(() => {
      setIsFanning(false);
    }, 1050);
  }, [reduceMotion]);

  // Direct comb cell click cycles empty -> nectar -> ripe -> capped (and capped -> ripe to inspect)
  const handleClickCell = (cellIdx: number) => {
    setCellStages((prev) =>
      prev.map((stage, i) => {
        if (i !== cellIdx) return stage;
        if (stage === "empty") return "nectar";
        if (stage === "nectar") {
          triggerFanBurst();
          return "ripe";
        }
        if (stage === "ripe") return "capped";
        return "ripe";
      }),
    );
  };

  const handleFillAllCells = () => {
    setCellStages((prev) => prev.map((stage) => (stage === "empty" ? "nectar" : stage)));
  };

  const handleFanAllCells = () => {
    triggerFanBurst();
    setCellStages((prev) =>
      prev.map((stage) => {
        if (stage === "empty") return "nectar";
        if (stage === "nectar") return "ripe";
        return stage;
      }),
    );
  };

  const handleCapRipeCells = () => {
    setCellStages((prev) =>
      prev.map((stage) => {
        if (stage === "ripe") return "capped";
        if (stage === "nectar") {
          triggerFanBurst();
          return "capped";
        }
        return stage;
      }),
    );
  };

  const handleResetComb = () => {
    setIsFanning(false);
    setCellStages(["nectar", "nectar", "nectar", "empty", "empty", "empty", "empty"]);
  };

  // Derived foraging metrics
  const nectarPct = Math.min(
    100,
    Math.round(
      Math.max(
        (sampledBloomIds.length / MEADOW_BLOOMS.length) * 100,
        activeWaypointIdx === 0
          ? 0
          : activeWaypointIdx === 1
            ? 42
            : activeWaypointIdx === 2
              ? 84
              : 100,
      ),
    ),
  );
  const pollenRadius =
    sampledBloomIds.length === 0 && activeWaypointIdx === 0
      ? 0
      : nectarPct < 45
        ? 1.9
        : nectarPct < 80
          ? 2.8
          : 3.6;
  const estimatedBlossomsThisTrip =
    nectarPct === 0 ? 0 : Math.min(84, Math.max(14, Math.round((nectarPct / 100) * 78)));
  const activeBloom = MEADOW_BLOOMS.find((b) => b.id === activeBloomId) ?? null;
  const sampledColors = useMemo(() => {
    const list = MEADOW_BLOOMS.filter((b) => sampledBloomIds.includes(b.id)).map(
      (b) => b.dropletColor,
    );
    return list.length > 0 ? list : [specimen.colorSecondaryHex];
  }, [sampledBloomIds, specimen.colorSecondaryHex]);

  // Derived comb metrics
  const combStats = useMemo<CombLabStats>(() => {
    const totalCells = cellStages.length;
    const nectarCount = cellStages.filter((s) => s === "nectar").length;
    const ripeCount = cellStages.filter((s) => s === "ripe").length;
    const cappedCount = cellStages.filter((s) => s === "capped").length;
    const nectarOrBetterCount = nectarCount + ripeCount + cappedCount;
    const ripeOrCappedCount = ripeCount + cappedCount;

    // Weighted moisture %: raw nectar ~78% water, ripe ~18%, wax-capped ~17.2%
    let moisturePct = 78;
    if (nectarOrBetterCount > 0) {
      const totalMoisture = nectarCount * 78 + ripeCount * 18.2 + cappedCount * 17.2;
      moisturePct = Math.round((totalMoisture / nectarOrBetterCount) * 10) / 10;
    }
    return {
      moisturePct,
      nectarOrBetterCount,
      ripeOrCappedCount,
      cappedCount,
      totalCells,
    };
  }, [cellStages]);

  useEffect(() => {
    onCombStatsChange?.(combStats);
  }, [combStats, onCombStatsChange]);

  useEffect(() => {
    onForagingStatsChange?.({
      sampledCount: sampledBloomIds.length,
      totalBlooms: MEADOW_BLOOMS.length,
      nectarPct,
      waggleActive,
      lastSampledLabel: activeBloom?.label ?? null,
    });
  }, [sampledBloomIds.length, nectarPct, waggleActive, activeBloom, onForagingStatsChange]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-ink-900/15 bg-gradient-to-br from-cream-50 via-cream-100 to-sage-100/85 p-4 shadow-sm sm:p-5">
      {/* Top Studio Mode Switcher + Contextual Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label="Bee and hive interactive mode"
          className="inline-flex rounded-full border border-ink-900/15 bg-cream-50 p-0.5 text-xs shadow-2xs"
        >
          <button
            type="button"
            onClick={() => onStudioLensChange("flight")}
            aria-pressed={studioLens === "flight"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-colors ${
              studioLens === "flight"
                ? "bg-ink-900 text-cream-50"
                : "text-ink-700 hover:text-ink-950"
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Field Flight</span>
            <span
              className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                studioLens === "flight" ? "bg-honey-400 text-ink-950" : "bg-cream-200 text-ink-700"
              }`}
            >
              {sampledBloomIds.length}/{MEADOW_BLOOMS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlayingFlight(false);
              setWaggleActive(false);
              onStudioLensChange("comb");
            }}
            aria-pressed={studioLens === "comb"}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition-colors ${
              studioLens === "comb" ? "bg-ink-900 text-cream-50" : "text-ink-700 hover:text-ink-950"
            }`}
          >
            <Hexagon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inside the Comb</span>
            <span
              className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                studioLens === "comb"
                  ? "bg-honey-400 text-ink-950"
                  : combStats.cappedCount > 0
                    ? "bg-honey-200 text-ink-950"
                    : "bg-cream-200 text-ink-700"
              }`}
            >
              {combStats.cappedCount}/{combStats.totalCells}
            </span>
          </button>
        </div>

        {/* Right Action Toolbar */}
        {studioLens === "flight" ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {!reduceMotion && (
              <button
                type="button"
                onClick={handleTogglePlayFlight}
                className="inline-flex items-center gap-1.5 rounded-full border border-honey-600/40 bg-honey-200/65 px-3 py-1.5 text-xs font-semibold text-ink-950 transition-colors hover:bg-honey-400/75"
              >
                {isPlayingFlight ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Fly Loop</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setIsPlayingFlight(false);
                setWaggleActive((prev) => !prev);
              }}
              aria-pressed={waggleActive}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                waggleActive
                  ? "border-honey-800 bg-honey-400 text-ink-950 font-semibold"
                  : "border-ink-900/15 bg-cream-50 text-ink-800 hover:bg-cream-200/75"
              }`}
              title="Show how scout bees communicate flower direction using sun angle"
            >
              <Sun className="h-3.5 w-3.5 text-honey-800" aria-hidden="true" />
              <span>Waggle Signal</span>
            </button>

            <button
              type="button"
              onClick={handleSkipFullRoute}
              className="inline-flex items-center gap-1 rounded-full border border-ink-900/15 bg-cream-50 px-3 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:bg-ink-900 hover:text-cream-50"
              title="Skip motion and reveal full foraging route and nectar load immediately"
            >
              <FastForward className="h-3 w-3" aria-hidden="true" />
              <span>Full Route</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleFillAllCells}
              className="inline-flex items-center gap-1 rounded-full border border-ink-900/15 bg-cream-50 px-2.5 py-1.5 text-xs font-medium text-ink-800 hover:bg-cream-200/80"
            >
              <Droplets className="h-3 w-3 text-honey-800" aria-hidden="true" />
              <span>1. Fill</span>
            </button>
            <button
              type="button"
              onClick={handleFanAllCells}
              className="inline-flex items-center gap-1 rounded-full border border-honey-600/40 bg-honey-200/65 px-2.5 py-1.5 text-xs font-semibold text-ink-950 hover:bg-honey-400/75"
            >
              <Wind className="h-3 w-3 text-honey-800" aria-hidden="true" />
              <span>2. Fan Wings</span>
            </button>
            <button
              type="button"
              onClick={handleCapRipeCells}
              className="inline-flex items-center gap-1 rounded-full border border-ink-900/15 bg-ink-900 px-3 py-1.5 text-xs font-semibold text-cream-50 hover:bg-honey-800"
            >
              <Hexagon className="h-3 w-3" aria-hidden="true" />
              <span>3. Cap Wax</span>
            </button>
            <button
              type="button"
              onClick={handleResetComb}
              aria-label="Reset honeycomb cells"
              title="Reset honeycomb cells"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink-900/15 bg-cream-50 text-ink-700 hover:bg-cream-200"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* LENS 1: INTERACTIVE FIELD FORAGING CANVAS                             */}
      {/* ===================================================================== */}
      {studioLens === "flight" && (
        <>
          <div className="relative overflow-hidden rounded-2xl border border-ink-900/12 bg-cream-50/85">
            <svg
              viewBox="0 0 740 365"
              onClick={handleMeadowCanvasClick}
              className="h-auto w-full cursor-crosshair select-none"
              role="group"
              aria-label="Interactive white-clover foraging diagram: choose flower heads or route stops"
            >
              <defs>
                <pattern
                  id={`survey-hex-${uid}`}
                  width="40"
                  height="69.28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M20 0 L40 11.54 L40 34.64 L20 46.18 L0 34.64 L0 11.54 Z"
                    fill="none"
                    stroke="#7A653B"
                    strokeOpacity="0.11"
                    strokeWidth="0.8"
                  />
                </pattern>
                <radialGradient id={`patch-gold-${uid}`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#F6DC93" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#F6DC93" stopOpacity="0.1" />
                </radialGradient>
                <radialGradient id={`patch-sage-${uid}`} cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#D7E2CF" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#D7E2CF" stopOpacity="0.15" />
                </radialGradient>
              </defs>

              <rect width="740" height="365" fill={`url(#survey-hex-${uid})`} />

              {/* Gentle meadow stream ribbon */}
              <path
                d="M210,365 C255,275 235,190 285,120 C320,70 390,40 450,0"
                fill="none"
                stroke="#B8C8C4"
                strokeWidth="12"
                strokeLinecap="round"
                strokeOpacity="0.42"
              />
              <path
                d="M214,365 C258,278 238,192 288,122 C322,72 392,42 452,0"
                fill="none"
                stroke="#FFFDF8"
                strokeWidth="2"
                strokeDasharray="10 14"
                strokeOpacity="0.6"
              />

              {/* Topographic Co-Blooming Patch Contours */}
              <ellipse
                cx="348"
                cy="114"
                rx="118"
                ry="66"
                fill={`url(#patch-gold-${uid})`}
                stroke="#C4711B"
                strokeOpacity="0.28"
                strokeDasharray="4 4"
              />
              <ellipse
                cx="612"
                cy="168"
                rx="102"
                ry="72"
                fill={`url(#patch-sage-${uid})`}
                stroke="#556950"
                strokeOpacity="0.32"
                strokeDasharray="4 4"
              />
              <ellipse
                cx="390"
                cy="288"
                rx="96"
                ry="44"
                fill="#ECE2CC"
                fillOpacity="0.72"
                stroke="#8A6B32"
                strokeOpacity="0.26"
              />

              {/* Range rings from Apiary Hive (130, 235) */}
              <circle
                cx="130"
                cy="235"
                r="155"
                fill="none"
                stroke="#463F35"
                strokeOpacity="0.12"
                strokeDasharray="3 5"
              />
              <circle
                cx="130"
                cy="235"
                r="335"
                fill="none"
                stroke="#463F35"
                strokeOpacity="0.12"
                strokeDasharray="3 5"
              />

              <WaxCombMark x={82} y={222} scale={0.65} />

              {/* Route Flight Arcs */}
              {ROUTE_SEGMENTS.map((seg, idx) => {
                const isReturnArc = idx === 3;
                const isLit = isReturnArc ? revealedUpToIdx >= 3 : revealedUpToIdx >= idx + 1;
                const pathD = `M${seg.p0.x},${seg.p0.y} C${seg.c1.x},${seg.c1.y} ${seg.c2.x},${seg.c2.y} ${seg.p1.x},${seg.p1.y}`;
                return (
                  <g key={idx}>
                    {isLit && (
                      <path
                        d={pathD}
                        fill="none"
                        stroke="#F6DC93"
                        strokeOpacity="0.65"
                        strokeWidth="7"
                        strokeLinecap="round"
                      />
                    )}
                    <path
                      d={pathD}
                      fill="none"
                      stroke={isLit ? (isReturnArc ? "#556950" : "#C4711B") : "#9E9382"}
                      strokeOpacity={isLit ? "0.92" : "0.32"}
                      strokeWidth={isLit ? "2.8" : "1.6"}
                      strokeDasharray={isReturnArc ? "4 4" : "6 5"}
                    />
                  </g>
                );
              })}

              {/* Optional Waggle Dance Sun-Compass Diagram Overlay */}
              {waggleActive && (
                <g aria-hidden="true">
                  {/* Warm Sun Reference in Upper-Left Sky */}
                  <g transform="translate(64, 54)">
                    <circle r="16" fill="#F6DC93" fillOpacity="0.65" />
                    <circle r="9" fill="#E5AF3E" stroke="#8D5218" strokeWidth="1.2" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <line
                        key={deg}
                        x1="0"
                        y1="-12"
                        x2="0"
                        y2="-15.5"
                        transform={`rotate(${deg})`}
                        stroke="#8D5218"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                    ))}
                  </g>
                  {/* Sun Bearing Line & Forage Angle Arc */}
                  <line
                    x1="176"
                    y1="212"
                    x2="74"
                    y2="68"
                    stroke="#8D5218"
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                    strokeDasharray="3 4"
                  />
                  <line
                    x1="176"
                    y1="212"
                    x2="318"
                    y2="122"
                    stroke="#C4711B"
                    strokeOpacity="0.7"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  {/* Figure-Eight Waggle Loop */}
                  <g transform="translate(176, 212) rotate(-32)">
                    <circle
                      cx="0"
                      cy="0"
                      r="34"
                      fill="#FFFDF8"
                      fillOpacity="0.84"
                      stroke="#C4711B"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M -24,0 C -24,-14 -4,-14 0,0 C 4,14 24,14 24,0 C 24,-14 4,-14 0,0 C -4,14 -24,14 -24,0 Z"
                      fill="none"
                      stroke="#8D5218"
                      strokeWidth="1.5"
                      strokeDasharray="3 2"
                    />
                    <path
                      d="M -11,0 Q -7,-4 -3,0 T 5,0 T 12,0"
                      fill="none"
                      stroke="#C4711B"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    x="176"
                    y="167"
                    textAnchor="middle"
                    fill="#553819"
                    fontFamily="'IBM Plex Mono', monospace"
                    fontSize="9"
                    fontWeight="600"
                  >
                    58° SUN BEARING
                  </text>
                </g>
              )}

              {/* Archival Zone Captions */}
              <g
                fill="#463F35"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="9.5"
                letterSpacing="0.08em"
                pointerEvents="none"
              >
                <text x="130" y="274" textAnchor="middle">
                  HIVE ALCOVE
                </text>
                <text x="345" y="42" textAnchor="middle">
                  SUNLIT DRIFT · TAP BLOOMS
                </text>
                <text x="615" y="92" textAnchor="middle">
                  HEDGEROW ARC · TAP BLOOMS
                </text>
                <text x="390" y="336" textAnchor="middle">
                  COMB RIPENING
                </text>
              </g>

              {/* Interactive Botanical Meadow Blossoms */}
              {MEADOW_BLOOMS.map((bloom) => {
                const isSampled = sampledBloomIds.includes(bloom.id);
                const isFocusedBloom = activeBloomId === bloom.id;
                return (
                  <g
                    key={bloom.id}
                    transform={`translate(${bloom.x}, ${bloom.y})`}
                    onClick={() => handleClickBloom(bloom)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleClickBloom(bloom);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Fly bee to ${bloom.label} in ${bloom.patchLabel}${isSampled ? " (sampled)" : ""}`}
                    className="cursor-pointer"
                  >
                    {/* Generous invisible touch target for mobile fingers */}
                    <circle r="22" fill="transparent" />

                    {/* Sampled golden pollen halo */}
                    {isSampled && (
                      <circle
                        r={isFocusedBloom ? 18 : 15}
                        fill="#F6DC93"
                        fillOpacity={isFocusedBloom ? "0.68" : "0.42"}
                        stroke="#C4711B"
                        strokeWidth="1.2"
                        strokeDasharray="2 2"
                      />
                    )}
                    {!isSampled && !reduceMotion && (
                      <circle
                        r="13"
                        fill="#FFFDF8"
                        fillOpacity="0.45"
                        stroke="#8D5218"
                        strokeOpacity="0.25"
                        strokeWidth="1"
                      />
                    )}

                    <BotanicalBloom kind={specimen.flowerType} />

                    {/* Tiny check dot once sampled */}
                    {isSampled && (
                      <circle
                        cx="9"
                        cy="-9"
                        r="4"
                        fill="#556950"
                        stroke="#FFFDF8"
                        strokeWidth="1"
                      />
                    )}
                  </g>
                );
              })}

              {/* Interactive Waypoint Nodes (01..04) */}
              {waypoints.map((wp, idx) => {
                const isCurrent = idx === activeWaypointIdx && !activeBloomId;
                const isStopActive = idx === activeWaypointIdx;
                const isRevealed = idx <= revealedUpToIdx;
                return (
                  <g
                    key={wp.id}
                    transform={`translate(${wp.x}, ${wp.y})`}
                    onClick={() => handleSelectWaypoint(idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Stop ${wp.stepNumber}: ${wp.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectWaypoint(idx);
                      }
                    }}
                  >
                    <circle r="23" fill="transparent" />
                    <circle
                      r={isStopActive ? 20 : 15}
                      fill={isStopActive ? "#E5AF3E" : isRevealed ? "#FBF8F1" : "#ECE2CC"}
                      fillOpacity={isStopActive ? "0.34" : "0.9"}
                      stroke={isStopActive ? "#783912" : "#463F35"}
                      strokeWidth={isCurrent ? "2.2" : "1.2"}
                    />
                    {idx === 0 ? (
                      <polygon
                        points="0,-11.5 10,-5.8 10,5.8 0,11.5 -10,5.8 -10,-5.8"
                        fill={isStopActive ? "#2C1C0D" : "#C4711B"}
                      />
                    ) : (
                      <circle
                        r="10"
                        fill={isStopActive ? "#2C1C0D" : isRevealed ? "#C4711B" : "#8A7E6E"}
                      />
                    )}
                    <text
                      y="3.6"
                      textAnchor="middle"
                      fill="#FFFDF8"
                      fontSize="10"
                      fontFamily="'IBM Plex Mono', monospace"
                      fontWeight="600"
                    >
                      {wp.stepNumber}
                    </text>
                  </g>
                );
              })}

              {/* Natural-History Oriented Honeybee Specimen Marker */}
              <g
                transform={`translate(${beePose.x.toFixed(1)}, ${beePose.y.toFixed(1)}) rotate(${beePose.angle.toFixed(1)})`}
                pointerEvents="none"
              >
                {/* Ground shadow (shifts slightly farther when airborne) */}
                <ellipse
                  cx="2"
                  cy={isFlying ? 12 : 6}
                  rx={isFlying ? 10 : 12}
                  ry={isFlying ? 7 : 8}
                  fill="#2C1C0D"
                  fillOpacity={isFlying ? "0.12" : "0.18"}
                />

                {/* Delicate curved antennae */}
                <path
                  d="M -1.8,-9.2 Q -4.6,-13.5 -6.8,-14.2 M 1.8,-9.2 Q 4.6,-13.5 6.8,-14.2"
                  fill="none"
                  stroke="#2C1C0D"
                  strokeWidth="1"
                  strokeLinecap="round"
                />

                {/* Hind legs + Dynamic Golden Pollen Baskets (Corbiculae) */}
                <path
                  d="M -4,2 L -7.8,6.5 M 4,2 L 7.8,6.5"
                  stroke="#2C1C0D"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {pollenRadius > 0 && (
                  <>
                    <circle
                      cx="-6.8"
                      cy="5.2"
                      r={pollenRadius}
                      fill="#F0AE34"
                      stroke="#783912"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="6.8"
                      cy="5.2"
                      r={pollenRadius}
                      fill="#F0AE34"
                      stroke="#783912"
                      strokeWidth="0.7"
                    />
                  </>
                )}

                {/* Head */}
                <ellipse cx="0" cy="-7.8" rx="3.4" ry="2.7" fill="#2C1C0D" />

                {/* Thorax */}
                <ellipse
                  cx="0"
                  cy="-2.8"
                  rx="4.6"
                  ry="4.2"
                  fill="#B87018"
                  stroke="#2C1C0D"
                  strokeWidth="1"
                />

                {/* Tapered Striped Abdomen */}
                <ellipse
                  cx="0"
                  cy="5.8"
                  rx="4.8"
                  ry="6.8"
                  fill="#E1A238"
                  stroke="#2C1C0D"
                  strokeWidth="1"
                />
                <path
                  d="M -4.4,3.2 Q 0,4.2 4.4,3.2 M -4.5,6.4 Q 0,7.4 4.5,6.4 M -3.5,9.5 Q 0,10.3 3.5,9.5"
                  fill="none"
                  stroke="#2C1C0D"
                  strokeWidth="1.45"
                />

                {/* Translucent Veined Wings (Flutter during flight when !reduceMotion) */}
                <g
                  style={{ transformOrigin: "-2px -3px" }}
                  className={isFlying && !reduceMotion ? "bee-wing-flutter-left" : ""}
                >
                  <ellipse
                    cx="-9.5"
                    cy="-0.5"
                    rx="8.8"
                    ry="4.1"
                    transform="rotate(-24 -9.5 -0.5)"
                    fill="#FFFDF8"
                    fillOpacity="0.9"
                    stroke="#463F35"
                    strokeWidth="0.85"
                  />
                </g>
                <g
                  style={{ transformOrigin: "2px -3px" }}
                  className={isFlying && !reduceMotion ? "bee-wing-flutter-right" : ""}
                >
                  <ellipse
                    cx="9.5"
                    cy="-0.5"
                    rx="8.8"
                    ry="4.1"
                    transform="rotate(24 9.5 -0.5)"
                    fill="#FFFDF8"
                    fillOpacity="0.9"
                    stroke="#463F35"
                    strokeWidth="0.85"
                  />
                </g>
              </g>
            </svg>

            {/* Inline Botanical Field Whisper Pill at Bottom of Map */}
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-900/10 bg-cream-50/95 px-3.5 py-2 text-xs text-ink-800"
            >
              {waggleActive ? (
                <span className="inline-flex items-center gap-1.5">
                  <Sun className="h-3.5 w-3.5 shrink-0 text-honey-800" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ink-950">Waggle run (58°):</strong>{" "}
                    Figure-eight angle relative to the sun directs nestmates toward blooming
                    patches.
                  </span>
                </span>
              ) : activeBloom ? (
                <span className="inline-flex items-center gap-1.5">
                  <Flower2 className="h-3.5 w-3.5 shrink-0 text-honey-800" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ink-950">{activeBloom.label}:</strong>{" "}
                    {activeBloom.note}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-ink-700">
                  <Flower2 className="h-3.5 w-3.5 shrink-0 text-honey-800" aria-hidden="true" />
                  <span>
                    Visit the white clover flower heads, then follow the route into the comb.
                  </span>
                </span>
              )}

              {(activeWaypointIdx === 3 || sampledBloomIds.length >= 3) && (
                <button
                  type="button"
                  onClick={() => {
                    setIsPlayingFlight(false);
                    setWaggleActive(false);
                    onStudioLensChange("comb");
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-honey-400/85 px-3 py-1 text-[11px] font-semibold text-ink-950 transition-colors hover:bg-honey-400"
                >
                  <span>Ripen in Comb</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Live Forager Load Telemetry Strip (Visual, Scannable) */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {/* 1. Multifloral Nectar Crop */}
            <div className="rounded-2xl border border-ink-900/12 bg-cream-50/90 px-3 py-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono uppercase tracking-wider text-ink-600">Nectar Crop</span>
                <span className="font-mono font-semibold text-ink-950">{nectarPct}% full</span>
              </div>
              <div
                className="mt-1.5 flex h-2.5 w-full overflow-hidden rounded-full bg-ink-900/10"
                aria-label={`Honey stomach ${nectarPct}% full with mixed floral nectar`}
              >
                {nectarPct > 0 &&
                  sampledColors.map((color, idx) => (
                    <span
                      key={idx}
                      style={{
                        width: `${nectarPct / sampledColors.length}%`,
                        backgroundColor: color,
                      }}
                      className="h-full transition-all duration-300"
                    />
                  ))}
              </div>
              <p className="mt-1 text-[11px] text-ink-700">
                {nectarPct === 0 ? "Empty leaving hive" : `Mixed patches · ~78% water`}
              </p>
            </div>

            {/* 2. Hind-Leg Pollen Baskets */}
            <div className="rounded-2xl border border-ink-900/12 bg-cream-50/90 px-3 py-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono uppercase tracking-wider text-ink-600">
                  Pollen Baskets
                </span>
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  {[1, 2].map((leg) => (
                    <span
                      key={leg}
                      className=" rounded-full border border-honey-800/40 transition-all"
                      style={{
                        width: pollenRadius > 0 ? `${Math.round(pollenRadius * 3.1)}px` : "6px",
                        height: pollenRadius > 0 ? `${Math.round(pollenRadius * 3.1)}px` : "6px",
                        backgroundColor: pollenRadius > 0 ? "#E5AF3E" : "#EFE4CA",
                      }}
                    />
                  ))}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-ink-950">
                {pollenRadius === 0
                  ? "Unloaded"
                  : pollenRadius < 2.5
                    ? "Fine Hair Dusting"
                    : "Golden Leg Pellets"}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-700">
                {sampledBloomIds.length}/{MEADOW_BLOOMS.length} clover heads visited
              </p>
            </div>

            {/* 3. Colony Foraging Scale */}
            <div className="rounded-2xl border border-ink-900/12 bg-cream-50/90 px-3 py-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono uppercase tracking-wider text-ink-600">
                  Colony Scale
                </span>
                <span className="font-mono text-[10px] text-honey-800">Multifloral</span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-ink-950">
                {estimatedBlossomsThisTrip === 0
                  ? "50–100 blooms / trip"
                  : `~${estimatedBlossomsThisTrip} blooms visited`}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-700">~2M flower visits fill one jar</p>
            </div>
          </div>

          {/* 4 Route Stop Buttons */}
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {waypoints.map((wp, idx) => {
              const isCurrent = idx === activeWaypointIdx;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => handleSelectWaypoint(idx)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                    isCurrent
                      ? "border-honey-600 bg-honey-400/35 font-semibold text-ink-950"
                      : "border-ink-900/12 bg-cream-50/85 text-ink-700 hover:bg-cream-200/70"
                  }`}
                >
                  <span className="block font-mono text-[10px] text-ink-500">
                    Leg 0{wp.stepNumber}
                  </span>
                  <span className="mt-0.5 block">
                    {["Leave the hive", "Gather nectar", "Cross patches", "Ripen & store"][idx]}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* ===================================================================== */}
      {/* LENS 2: INSIDE THE COMB — INTERACTIVE RIPENING & WAX CAPPING LAB      */}
      {/* ===================================================================== */}
      {studioLens === "comb" && (
        <>
          <div className="relative overflow-hidden rounded-2xl border border-ink-900/15 bg-gradient-to-b from-[#3A2411] via-[#4D3016] to-[#321E0E] text-cream-50">
            <svg
              viewBox="0 0 740 350"
              className="h-auto w-full select-none"
              role="group"
              aria-label="Interactive honeycomb cells: click cells to deposit nectar, fan wings to ripen honey, and seal in beeswax"
            >
              <defs>
                <radialGradient id={`comb-hearth-${uid}`} cx="50%" cy="50%" r="58%">
                  <stop offset="0%" stopColor="#F6DC93" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#C4711B" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#2C1C0D" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`raw-nectar-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF8DF" />
                  <stop offset="55%" stopColor={specimen.colorSecondaryHex} />
                  <stop offset="100%" stopColor="#DFB456" />
                </linearGradient>
                <linearGradient id={`ripe-honey-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={specimen.colorSecondaryHex} />
                  <stop offset="55%" stopColor={specimen.colorHex} />
                  <stop offset="100%" stopColor={specimen.colorShadowHex} />
                </linearGradient>
                <linearGradient id={`wax-cap-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF4" />
                  <stop offset="55%" stopColor="#F4E3B8" />
                  <stop offset="100%" stopColor="#DEC282" />
                </linearGradient>
              </defs>

              <rect width="740" height="350" fill={`url(#comb-hearth-${uid})`} />

              {/* Subtle Background Comb Context Cells */}
              <g aria-hidden="true" opacity="0.35">
                {COMB_BACKDROP_CELLS.map((c, idx) => (
                  <polygon
                    key={idx}
                    points={hexPolygonPoints(c.cx, c.cy, HEX_R)}
                    fill="#2D1A0B"
                    stroke="#B88232"
                    strokeWidth="2"
                  />
                ))}
              </g>

              {/* Warm Wing-Fanning Airflow Ripples Across Comb */}
              {isFanning && !reduceMotion && (
                <g
                  fill="none"
                  stroke="#F6DC93"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M 135,142 Q 255,118 365,142 T 595,138" className="comb-airflow-wave" />
                  <path d="M 145,186 Q 265,164 375,186 T 605,182" className="comb-airflow-wave" />
                  <path d="M 140,228 Q 260,206 370,228 T 595,224" className="comb-airflow-wave" />
                </g>
              )}

              {/* 7 Interactive Hero Hexagonal Beeswax Cells */}
              {COMB_HERO_CELLS.map((cell, idx) => {
                const stage = cellStages[idx];
                const actionHint =
                  stage === "empty"
                    ? "deposit raw nectar"
                    : stage === "nectar"
                      ? "fan and ripen into honey"
                      : stage === "ripe"
                        ? "seal with beeswax cap"
                        : "uncap to inspect ripe honey";
                return (
                  <g
                    key={cell.id}
                    onClick={() => handleClickCell(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleClickCell(idx);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${cell.label}: currently ${stage}. Click to ${actionHint}`}
                    className="cursor-pointer group"
                  >
                    {/* Outer Beeswax Wall */}
                    <polygon
                      points={hexPolygonPoints(cell.cx, cell.cy, HEX_R)}
                      fill="#5A3413"
                      stroke="#F2C66D"
                      strokeWidth="3.2"
                    />

                    {/* Inner Cell Cavity / Fill */}
                    <polygon
                      points={hexPolygonPoints(cell.cx, cell.cy, HEX_R - 4.5)}
                      fill={
                        stage === "empty"
                          ? "#3D230D"
                          : stage === "nectar"
                            ? `url(#raw-nectar-${uid})`
                            : stage === "ripe"
                              ? `url(#ripe-honey-${uid})`
                              : `url(#wax-cap-${uid})`
                      }
                      fillOpacity={stage === "nectar" ? "0.78" : "0.96"}
                    />

                    {/* Visual Details Per Cell Stage */}
                    {stage === "empty" && (
                      <g pointerEvents="none">
                        <polygon
                          points={hexPolygonPoints(cell.cx, cell.cy, HEX_R * 0.52)}
                          fill="none"
                          stroke="#9E682B"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                        <text
                          x={cell.cx}
                          y={cell.cy + 3.5}
                          textAnchor="middle"
                          fill="#E6CFA1"
                          fillOpacity="0.72"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="9"
                        >
                          + NECTAR
                        </text>
                      </g>
                    )}

                    {stage === "nectar" && (
                      <g pointerEvents="none">
                        {/* Watery ripple & multifloral pollen specks */}
                        <circle
                          cx={cell.cx - 8}
                          cy={cell.cy - 6}
                          r="2.2"
                          fill="#C4711B"
                          fillOpacity="0.55"
                        />
                        <circle
                          cx={cell.cx + 9}
                          cy={cell.cy + 4}
                          r="1.8"
                          fill="#8D5218"
                          fillOpacity="0.45"
                        />
                        <path
                          d={`M ${cell.cx - 16} ${cell.cy - 10} Q ${cell.cx} ${cell.cy - 18} ${cell.cx + 16} ${cell.cy - 10}`}
                          fill="none"
                          stroke="#FFFDF8"
                          strokeOpacity="0.75"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                        <text
                          x={cell.cx}
                          y={cell.cy + 14}
                          textAnchor="middle"
                          fill="#3A2411"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="8.5"
                          fontWeight="600"
                        >
                          ~78% H2O
                        </text>
                      </g>
                    )}

                    {stage === "ripe" && (
                      <g pointerEvents="none">
                        {/* Rich glossy meniscus highlight of thickened honey */}
                        <path
                          d={`M ${cell.cx - 18} ${cell.cy - 11} Q ${cell.cx} ${cell.cy - 22} ${cell.cx + 18} ${cell.cy - 11}`}
                          fill="none"
                          stroke="#FFFDF4"
                          strokeOpacity="0.88"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        />
                        <circle
                          cx={cell.cx - 10}
                          cy={cell.cy - 12}
                          r="2.5"
                          fill="#FFFDF8"
                          fillOpacity="0.82"
                        />
                        <text
                          x={cell.cx}
                          y={cell.cy + 14}
                          textAnchor="middle"
                          fill="#FFFDF8"
                          fontFamily="'IBM Plex Mono', monospace"
                          fontSize="8.5"
                          fontWeight="600"
                        >
                          RIPE · CAP
                        </text>
                      </g>
                    )}

                    {stage === "capped" && (
                      <g pointerEvents="none">
                        {/* Sculpted natural beeswax seal texture */}
                        <polygon
                          points={hexPolygonPoints(cell.cx, cell.cy, HEX_R - 12)}
                          fill="none"
                          stroke="#C8A55C"
                          strokeOpacity="0.55"
                          strokeWidth="1.2"
                          strokeDasharray="4 2"
                        />
                        <circle cx={cell.cx} cy={cell.cy} r="9" fill="#556950" fillOpacity="0.18" />
                        <path
                          d={`M ${cell.cx - 4} ${cell.cy + 0.5} L ${cell.cx - 1} ${cell.cy + 3.5} L ${cell.cx + 5} ${cell.cy - 3}`}
                          fill="none"
                          stroke="#553819"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Two Illustrated House Bees Tending & Fanning the Comb */}
              {[
                { x: 138, y: 175, rot: 74 },
                { x: 602, y: 172, rot: -76 },
              ].map((hb, idx) => (
                <g
                  key={idx}
                  transform={`translate(${hb.x}, ${hb.y}) rotate(${hb.rot}) scale(1.22)`}
                  pointerEvents="none"
                >
                  <ellipse cx="0" cy="4" rx="10" ry="12" fill="#180E05" fillOpacity="0.32" />
                  <path
                    d="M -2,-9 Q -4.5,-13 -6.5,-13.5 M 2,-9 Q 4.5,-13 6.5,-13.5"
                    fill="none"
                    stroke="#F6DC93"
                    strokeWidth="0.9"
                  />
                  <ellipse cx="0" cy="-7.5" rx="3.4" ry="2.6" fill="#231409" />
                  <ellipse
                    cx="0"
                    cy="-2.5"
                    rx="4.6"
                    ry="4.2"
                    fill="#C47B1E"
                    stroke="#231409"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="0"
                    cy="6"
                    rx="4.8"
                    ry="6.8"
                    fill="#E5A93C"
                    stroke="#231409"
                    strokeWidth="1"
                  />
                  <path
                    d="M -4.4,3.4 Q 0,4.4 4.4,3.4 M -4.4,6.6 Q 0,7.5 4.4,6.6 M -3.4,9.6 Q 0,10.3 3.4,9.6"
                    fill="none"
                    stroke="#231409"
                    strokeWidth="1.4"
                  />
                  <g
                    style={{ transformOrigin: "-2px -3px" }}
                    className={isFanning && !reduceMotion ? "bee-wing-flutter-left" : ""}
                  >
                    <ellipse
                      cx="-9.5"
                      cy="-0.5"
                      rx="8.8"
                      ry="4"
                      transform="rotate(-26 -9.5 -0.5)"
                      fill="#FFFDF8"
                      fillOpacity="0.88"
                      stroke="#553819"
                      strokeWidth="0.8"
                    />
                  </g>
                  <g
                    style={{ transformOrigin: "2px -3px" }}
                    className={isFanning && !reduceMotion ? "bee-wing-flutter-right" : ""}
                  >
                    <ellipse
                      cx="9.5"
                      cy="-0.5"
                      rx="8.8"
                      ry="4"
                      transform="rotate(26 9.5 -0.5)"
                      fill="#FFFDF8"
                      fillOpacity="0.88"
                      stroke="#553819"
                      strokeWidth="0.8"
                    />
                  </g>
                </g>
              ))}

              {/* Comb Header Caption */}
              <text
                x="370"
                y="26"
                textAnchor="middle"
                fill="#F6DC93"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="9.5"
                letterSpacing="0.1em"
              >
                TAP ANY HEXAGON CELL · NECTAR → WING FANNING → BEESWAX SEAL
              </text>
            </svg>

            {/* Bottom Comb Status Bar */}
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 border-t border-cream-50/12 bg-[#28180B]/90 px-3.5 py-2.5 text-xs text-cream-100"
            >
              <span>
                {combStats.cappedCount === combStats.totalCells ? (
                  <strong className="font-semibold text-honey-200">
                    All 7 cells sealed in wax—low moisture preserves ripe honey naturally.
                  </strong>
                ) : combStats.ripeOrCappedCount > 0 ? (
                  <>
                    <strong className="font-semibold text-honey-200">Ripening underway:</strong> Tap
                    glistening ripe cells (or “3. Cap Wax”) to seal them in beeswax.
                  </>
                ) : (
                  <>
                    <strong className="font-semibold text-honey-200">House bees waiting:</strong>{" "}
                    Tap cells or press “2. Fan Wings” to evaporate water from raw nectar.
                  </>
                )}
              </span>

              <button
                type="button"
                onClick={() => onStudioLensChange("flight")}
                className="font-mono text-[11px] uppercase tracking-wider text-honey-200 underline-offset-4 hover:underline"
              >
                ← Back to Field Map
              </button>
            </div>
          </div>

          {/* Moisture & Ripening Gauge + 3-Step Legend */}
          <div className="mt-3 rounded-2xl border border-ink-900/12 bg-cream-50/92 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-ink-950">
                Nectar Moisture Evaporation (Illustrative)
              </span>
              <span className="font-mono text-[11px] font-semibold text-honey-800">
                ~{combStats.moisturePct}% water · {combStats.cappedCount}/{combStats.totalCells}{" "}
                cells wax-capped
              </span>
            </div>

            <div className="relative mt-2 h-3 w-full overflow-hidden rounded-full bg-cream-200">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.max(14, ((82 - combStats.moisturePct) / (82 - 17.2)) * 100))}%`,
                  background: `linear-gradient(90deg, ${specimen.colorSecondaryHex} 0%, ${specimen.colorHex} 70%, ${specimen.colorShadowHex} 100%)`,
                }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-ink-600">
              <span>Raw Nectar (~78% water)</span>
              <span>Enzymes + Fanning</span>
              <span>Ripe Honey (~17.5% water)</span>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {[
              {
                step: "Stage 01",
                title: "Deposit Nectar",
                done: combStats.nectarOrBetterCount >= 4,
                onClick: handleFillAllCells,
              },
              {
                step: "Stage 02",
                title: "Fan & Ripen",
                done: combStats.ripeOrCappedCount >= 4,
                onClick: handleFanAllCells,
              },
              {
                step: "Stage 03",
                title: "Seal in Wax",
                done: combStats.cappedCount === combStats.totalCells,
                onClick: handleCapRipeCells,
              },
            ].map((item) => (
              <button
                key={item.step}
                type="button"
                onClick={item.onClick}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                  item.done
                    ? "border-sage-600/35 bg-sage-100/80 font-semibold text-ink-950"
                    : "border-ink-900/12 bg-cream-50/90 text-ink-800 hover:bg-cream-200/75"
                }`}
              >
                <span>
                  <span className="block font-mono text-[10px] text-ink-500">{item.step}</span>
                  <span className="mt-0.5 block">{item.title}</span>
                </span>
                {item.done && (
                  <Check className="h-3.5 w-3.5 shrink-0 text-sage-800" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
