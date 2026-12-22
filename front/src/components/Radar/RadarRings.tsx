import clsx from "clsx";
import type { TRadarFrame } from "@/types/radar.t";
import { countRings, ringRadius } from "@/utils/radar.utils";
import styles from "./Radar.module.css";

const RING_ENTRANCE_STEP_MS = 36;
const FARTHEST_OPACITY = 0.05;
const NEAREST_OPACITY_GAIN = 0.27;
const OPACITY_FALLOFF = 1.7;
const LIT_OPACITY = 0.95;
const NEIGHBOR_OPACITY_GAIN = 0.26;
const HELD_OPACITY_GAIN = 0.16;

interface RadarRingsProps {
  frame: TRadarFrame;
  hoveredRing: number | null;
  heldRings: number[];
  isDimmed: boolean;
}

export default function RadarRings({
  frame,
  hoveredRing,
  heldRings,
  isDimmed,
}: RadarRingsProps) {
  const ringCount = countRings(frame);

  const opacityOf = (ring: number): number => {
    const share = 1 - ring / ringCount;
    const opacity =
      FARTHEST_OPACITY + NEAREST_OPACITY_GAIN * share ** OPACITY_FALLOFF;

    if (ring === hoveredRing) {
      return LIT_OPACITY;
    }
    if (hoveredRing !== null && Math.abs(ring - hoveredRing) === 1) {
      return opacity + NEIGHBOR_OPACITY_GAIN;
    }
    return heldRings.includes(ring) ? opacity + HELD_OPACITY_GAIN : opacity;
  };

  return (
    <svg className={clsx(styles.rings, isDimmed && styles.dimmed)} aria-hidden>
      {Array.from({ length: ringCount }, (_, ring) => (
        <circle
          key={ring}
          className={clsx(styles.ring, ring === hoveredRing && styles.lit)}
          cx={frame.center.x}
          cy={frame.center.y}
          r={ringRadius(frame, ring)}
          style={{
            opacity: opacityOf(ring),
            animationDelay: `${ring * RING_ENTRANCE_STEP_MS}ms`,
          }}
        />
      ))}
    </svg>
  );
}
