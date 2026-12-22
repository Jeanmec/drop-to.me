import clsx from "clsx";
import {
  useState,
  type PointerEvent,
  type ReactNode,
  type RefCallback,
} from "react";
import { RadarMode, type TRadarFrame } from "@/types/radar.t";
import { findRingAt } from "@/utils/radar.utils";
import RadarLight from "./RadarLight";
import RadarRings from "./RadarRings";
import styles from "./Radar.module.css";

interface RadarFieldProps {
  frame: TRadarFrame | null;
  mode: RadarMode;
  heldRings: number[];
  observeFrame: RefCallback<HTMLElement>;
  children: ReactNode;
}

export default function RadarField({
  frame,
  mode,
  heldRings,
  observeFrame,
  children,
}: RadarFieldProps) {
  const [hoveredRing, setHoveredRing] = useState<number | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!frame || frame.isPhone || event.pointerType === "touch") {
      return;
    }
    const origin = event.currentTarget.getBoundingClientRect();
    setHoveredRing(
      findRingAt(frame, {
        x: event.clientX - origin.left,
        y: event.clientY - origin.top,
      }),
    );
  };

  return (
    <section
      ref={observeFrame}
      aria-label="Send files"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredRing(null)}
      className={clsx(
        styles.field,
        "relative z-1 h-svh min-h-140 overflow-clip",
      )}
    >
      {frame && (
        <RadarRings
          frame={frame}
          hoveredRing={hoveredRing}
          heldRings={heldRings}
          isDimmed={mode === RadarMode.SILENT}
        />
      )}
      <RadarLight frame={frame} mode={mode} />
      {children}
    </section>
  );
}
