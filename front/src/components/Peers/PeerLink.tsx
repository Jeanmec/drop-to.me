import clsx from "clsx";
import { PeerActivity } from "@/types/peer.t";
import type { TRadarFrame, TSlot } from "@/types/radar.t";
import { isPeerTransferring } from "@/utils/peer.utils";
import { nodeMetrics } from "@/utils/seats.utils";
import styles from "./Peers.module.css";

const LINK_OVERLAP = 6;
const LONGEST_STREAK = 90;
const STREAK_SHARE = 0.55;

interface PeerLinkProps {
  frame: TRadarFrame;
  slot: TSlot;
  activity: PeerActivity;
}

export default function PeerLink({ frame, slot, activity }: PeerLinkProps) {
  const offsetX = slot.center.x - frame.center.x;
  const offsetY = slot.center.y - frame.center.y;
  const start = frame.hubRadius - LINK_OVERLAP;
  const end =
    Math.hypot(offsetX, offsetY) -
    nodeMetrics(frame.isPhone).disc / 2 +
    LINK_OVERLAP;
  const span = end - start;

  return (
    <span
      className={styles.link}
      style={{
        "--span": `${span}px`,
        "--streak": `${Math.min(LONGEST_STREAK, span * STREAK_SHARE)}px`,
        left: frame.center.x + start,
        top: frame.center.y,
        width: span,
        transformOrigin: `${-start}px 50%`,
        rotate: `${Math.atan2(offsetY, offsetX)}rad`,
      }}
      aria-hidden
    >
      <span
        className={clsx(
          styles.line,
          activity === PeerActivity.SENT && styles.delivered,
        )}
      />
      {isPeerTransferring(activity) && (
        <span
          className={clsx(
            styles.track,
            activity === PeerActivity.INCOMING && styles.inward,
          )}
        >
          <span className={styles.streak} />
        </span>
      )}
    </span>
  );
}
