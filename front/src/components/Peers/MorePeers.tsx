import clsx from "clsx";
import QuietZone from "@/components/ui/QuietZone";
import type { TRadarFrame, TSlot } from "@/types/radar.t";
import PeerSeat from "./PeerSeat";
import styles from "./Peers.module.css";

interface MorePeersProps {
  frame: TRadarFrame;
  slot: TSlot;
  extraCount: number;
  peerCount: number;
  onOpen: () => void;
}

export default function MorePeers({
  frame,
  slot,
  extraCount,
  peerCount,
  onOpen,
}: MorePeersProps) {
  return (
    <PeerSeat frame={frame} slot={slot}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Show all ${peerCount} devices`}
        aria-haspopup="dialog"
        className={clsx(
          styles.disc,
          "text-label z-4 cursor-pointer leading-none font-semibold tabular-nums",
        )}
      >
        +{extraCount}
      </button>
      <span className="max-md:text-caption text-sm font-semibold" aria-hidden>
        <QuietZone>more</QuietZone>
      </span>
    </PeerSeat>
  );
}
