import { useTransferStore } from "@/stores/useTransferStore";
import { HubMode } from "@/types/hub.t";
import { TransferPhase } from "@/types/transfer.t";
import { formatRemainingTime } from "@/utils/time.utils";
import styles from "./Hub.module.css";

interface HubHintProps {
  mode: HubMode;
}

const describeWork = (
  phase: TransferPhase,
  remainingSeconds: number | null,
): string => {
  if (phase !== TransferPhase.SENDING) {
    return "getting ready…";
  }
  return remainingSeconds === null
    ? ""
    : `${formatRemainingTime(remainingSeconds)} left`;
};

export default function HubHint({ mode }: HubHintProps) {
  const phase = useTransferStore((state) => state.phase);
  const remainingSeconds = useTransferStore((state) => state.remainingSeconds);

  switch (mode) {
    case HubMode.BLOCKED:
    case HubMode.LINKING:
      return null;
    case HubMode.ALONE:
      return <span className={styles.hint}>no device yet</span>;
    case HubMode.DROPPING:
      return <span className={styles.hint}>release anywhere</span>;
    case HubMode.BUSY:
      return (
        <span className={styles.hint} aria-hidden>
          {describeWork(phase, remainingSeconds)}
        </span>
      );
    case HubMode.READY:
      return (
        <span className={styles.hint}>
          <span className="pointer-coarse:hidden">or drop anywhere</span>
          <span className="pointer-fine:hidden">tap to choose</span>
        </span>
      );
    case HubMode.SENT:
      return (
        <span className={styles.hint}>
          <span className="pointer-coarse:hidden">click</span>
          <span className="pointer-fine:hidden">tap</span> to send more
        </span>
      );
  }
}
