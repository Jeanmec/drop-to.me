import clsx from "clsx";
import type { ReactNode, RefCallback } from "react";
import { RadarMode, type TRadarFrame } from "@/types/radar.t";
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
  return (
    <section
      ref={observeFrame}
      aria-label="Send files"
      className={clsx(
        styles.field,
        "relative z-1 h-svh min-h-140 overflow-clip",
      )}
    >
      {frame && (
        <RadarRings
          frame={frame}
          heldRings={heldRings}
          isDimmed={mode === RadarMode.SILENT}
        />
      )}
      <RadarLight frame={frame} mode={mode} />
      {children}
    </section>
  );
}
