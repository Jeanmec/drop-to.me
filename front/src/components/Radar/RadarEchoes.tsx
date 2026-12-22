import clsx from "clsx";
import styles from "./Radar.module.css";

interface RadarEchoesProps {
  className: string;
  isHeard: boolean;
}

export default function RadarEchoes({ className, isHeard }: RadarEchoesProps) {
  return (
    <span className={clsx(styles.echoes, className, isHeard && styles.heard)}>
      <span className={styles.echo} />
      <span className={styles.echo} />
    </span>
  );
}
