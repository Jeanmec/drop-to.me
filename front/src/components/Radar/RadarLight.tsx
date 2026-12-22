import clsx from "clsx";
import { RadarMode, type TRadarFrame } from "@/types/radar.t";
import { radarReach } from "@/utils/radar.utils";
import RadarEchoes from "./RadarEchoes";
import styles from "./Radar.module.css";

interface RadarLightProps {
  frame: TRadarFrame | null;
  mode: RadarMode;
}

const haloClass = (mode: RadarMode): string | undefined => {
  switch (mode) {
    case RadarMode.SILENT:
      return styles.dimmed;
    case RadarMode.SEARCHING:
      return styles.faint;
    default:
      return undefined;
  }
};

export default function RadarLight({ frame, mode }: RadarLightProps) {
  const reach = frame && radarReach(frame);
  const isSearching = mode === RadarMode.SEARCHING;

  return (
    <div
      className={styles.light}
      style={{
        "--reach": reach ? `${Math.ceil(reach * 2)}px` : undefined,
        "--near": frame && reach ? frame.hubRadius / reach : undefined,
      }}
      aria-hidden
    >
      <span className={clsx(styles.halo, haloClass(mode))} />
      <span className={clsx(styles.sweep, isSearching && styles.sweeping)} />
      <RadarEchoes
        className={styles.outward}
        isHeard={isSearching || mode === RadarMode.CALLING}
      />
      <RadarEchoes
        className={styles.inward}
        isHeard={mode === RadarMode.RECEIVING}
      />
      <RadarEchoes
        className={styles.hurried}
        isHeard={mode === RadarMode.DROPPING}
      />
      <RadarEchoes
        className={styles.delivered}
        isHeard={mode === RadarMode.DELIVERED}
      />
    </div>
  );
}
