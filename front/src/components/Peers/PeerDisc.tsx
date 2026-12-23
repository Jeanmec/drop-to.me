import clsx from "clsx";
import Icon from "@/components/Icons/Icon";
import type { DeviceKind } from "@/types/device.t";
import { PeerActivity } from "@/types/peer.t";
import { COMPLETE_PERCENT } from "@/utils/percent.utils";
import DeviceIcon from "./DeviceIcon";
import styles from "./Peers.module.css";

interface PeerDiscProps {
  kind: DeviceKind | undefined;
  activity: PeerActivity;
  progress: number; // 0-100
}

const activityClass = (activity: PeerActivity): string | undefined => {
  switch (activity) {
    case PeerActivity.LEFT:
      return clsx(styles.left, styles.leaving);
    case PeerActivity.LINKING:
      return styles.linking;
    case PeerActivity.CHOOSING:
      return styles.choosing;
    case PeerActivity.SENDING:
    case PeerActivity.INCOMING:
      return styles.busy;
    case PeerActivity.SENT:
      return styles.sent;
    case PeerActivity.IDLE:
      return undefined;
  }
};

export default function PeerDisc({ kind, activity, progress }: PeerDiscProps) {
  return (
    <span
      className={clsx(styles.spot, activityClass(activity))}
      style={{ "--progress": progress / COMPLETE_PERCENT }}
      aria-hidden
    >
      <span className={styles.disc}>
        <DeviceIcon kind={kind} className={styles.icon} />
      </span>
      <span className={styles.gauge} />
      <span className={styles.pending} />
      {activity === PeerActivity.SENT && (
        <span className={styles.badge}>
          <Icon.check className="size-3.25" />
        </span>
      )}
    </span>
  );
}
