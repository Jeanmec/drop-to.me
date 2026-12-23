import Icon from "@/components/Icons/Icon";
import { HubMode } from "@/types/hub.t";
import styles from "./Hub.module.css";

interface HubPictureProps {
  mode: HubMode;
  progress: number; // 0-100
}

export default function HubPicture({ mode, progress }: HubPictureProps) {
  switch (mode) {
    case HubMode.LINKING:
      return null;
    case HubMode.BLOCKED:
      return <Icon.reload className={styles.glyph} />;
    case HubMode.BUSY:
      return (
        <span
          className={`${styles.percent} font-display font-semibold tabular-nums`}
        >
          {progress}%
        </span>
      );
    case HubMode.SENT:
      return <Icon.check className={styles.tick} />;
    case HubMode.ALONE:
    case HubMode.READY:
    case HubMode.DROPPING:
      return <Icon.upload className={styles.glyph} />;
  }
}
