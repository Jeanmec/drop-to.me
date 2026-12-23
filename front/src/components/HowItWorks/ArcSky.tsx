import LightStreak from "@/components/ui/LightStreak";
import type { TStepArc } from "@/types/arc.t";
import styles from "./HowItWorks.module.css";

const STREAK_HALF_WIDTH = 1.7;

interface ArcSkyProps {
  arc: TStepArc;
}

export default function ArcSky({ arc }: ArcSkyProps) {
  return (
    <div
      className={styles.sky}
      style={{
        "--arc-x": `${arc.center.x}px`,
        "--arc-y": `${arc.center.y}px`,
        "--arc-radius": `${arc.radius}px`,
        "--arc-from": `${arc.startDegrees}deg`,
        "--arc-to": `${arc.endDegrees}deg`,
      }}
      aria-hidden
    >
      <span className={styles.circle} />
      <span className={styles.circle} />
      <span className={styles.circle} />
      <span className={styles.course}>
        <svg className={styles.streak}>
          <LightStreak
            radius={arc.radius}
            tailRadians={arc.tailRadians}
            halfWidth={STREAK_HALF_WIDTH}
          />
        </svg>
      </span>
    </div>
  );
}
