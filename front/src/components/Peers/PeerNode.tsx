import AnimationTimer from "@/components/ui/AnimationTimer";
import type { PlacedPeer } from "@/hooks/usePeerOrbit";
import { PeerActivity } from "@/types/peer.t";
import type { TRadarFrame } from "@/types/radar.t";
import { getPeerActivity, getPeerProgress } from "@/utils/peer.utils";
import PeerDisc from "./PeerDisc";
import PeerLabel from "./PeerLabel";
import PeerSeat from "./PeerSeat";

interface PeerNodeProps {
  frame: TRadarFrame;
  placedPeer: PlacedPeer;
  onGone: (peerId: string) => void;
}

export default function PeerNode({ frame, placedPeer, onGone }: PeerNodeProps) {
  const { seat, slot, peer } = placedPeer;
  const activity = getPeerActivity(peer);
  const progress = getPeerProgress(peer);

  return (
    <PeerSeat frame={frame} slot={slot}>
      <PeerDisc
        kind={seat.device?.kind}
        activity={activity}
        progress={progress}
      />
      <PeerLabel
        device={seat.device}
        activity={activity}
        progress={progress}
        isPhone={frame.isPhone}
      />
      {activity === PeerActivity.LEFT && (
        <AnimationTimer
          className="animate-farewell"
          onElapsed={() => onGone(seat.peerId)}
        />
      )}
    </PeerSeat>
  );
}
