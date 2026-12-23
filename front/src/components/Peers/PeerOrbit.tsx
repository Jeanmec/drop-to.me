import { useCallback, useState } from "react";
import AnimationTimer from "@/components/ui/AnimationTimer";
import type { PeerOrbitState } from "@/hooks/usePeerOrbit";
import { usePeersStore } from "@/stores/usePeersStore";
import {
  selectIsTransferLocked,
  useTransferStore,
} from "@/stores/useTransferStore";
import { PeerActivity } from "@/types/peer.t";
import type { TRadarFrame } from "@/types/radar.t";
import { getPeerActivity, isPeerTransferring } from "@/utils/peer.utils";
import DevicesModal from "./DevicesModal";
import MorePeers from "./MorePeers";
import PeerCount from "./PeerCount";
import PeerLink from "./PeerLink";
import PeerNode from "./PeerNode";

interface PeerOrbitProps {
  frame: TRadarFrame;
  orbit: PeerOrbitState;
}

const hasLink = (activity: PeerActivity): boolean =>
  isPeerTransferring(activity) || activity === PeerActivity.SENT;

export default function PeerOrbit({ frame, orbit }: PeerOrbitProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const openList = () => setIsListOpen(true);
  const closeList = useCallback(() => setIsListOpen(false), []);
  const peers = usePeersStore((state) => state.targetPeers);
  const updatePeer = usePeersStore((state) => state.updatePeer);
  const isTransferLocked = useTransferStore(selectIsTransferLocked);
  const servedPeers = isTransferLocked
    ? []
    : peers.filter((peer) => getPeerActivity(peer) === PeerActivity.SENT);

  return (
    <>
      {orbit.placedPeers
        .filter(({ peer }) => hasLink(getPeerActivity(peer)))
        .map(({ seat, slot, peer }) => (
          <PeerLink
            key={seat.peerId}
            frame={frame}
            slot={slot}
            activity={getPeerActivity(peer)}
          />
        ))}
      {orbit.placedPeers.length > 0 && (
        <ul aria-label="Connected devices">
          {orbit.placedPeers.map((placedPeer) => (
            <PeerNode
              key={placedPeer.seat.peerId}
              frame={frame}
              placedPeer={placedPeer}
              onGone={orbit.releaseSeat}
            />
          ))}
          {orbit.moreSlot && (
            <MorePeers
              frame={frame}
              slot={orbit.moreSlot}
              extraCount={orbit.extraCount}
              peerCount={peers.length}
              onOpen={openList}
            />
          )}
        </ul>
      )}
      {orbit.isCrowded && <PeerCount peers={peers} onOpen={openList} />}
      <DevicesModal isOpen={isListOpen} onClose={closeList} />
      {servedPeers.map(({ peerId }) => (
        <AnimationTimer
          key={peerId}
          className="animate-sent"
          onElapsed={() => updatePeer(peerId, { sendProgress: undefined })}
        />
      ))}
    </>
  );
}
