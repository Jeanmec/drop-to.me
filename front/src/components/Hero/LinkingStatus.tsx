import { useState } from "react";
import AnimationTimer from "@/components/ui/AnimationTimer";
import StatusLine from "@/components/ui/StatusLine";
import { useIsOffline } from "@/hooks/useIsOffline";
import { usePeersStore } from "@/stores/usePeersStore";
import { useRoomStore } from "@/stores/useRoomStore";
import { useSessionStore } from "@/stores/useSessionStore";
import { countDevices } from "@/utils/peer.utils";

export default function LinkingStatus() {
  const [isPatienceSpent, setIsPatienceSpent] = useState(false);
  const isOffline = useIsOffline();
  const isJoining = useSessionStore((state) => state.isJoining);
  const isRoomJoined = useSessionStore((state) => state.isRoomJoined);
  const roomCode = useRoomStore((state) => state.roomCode);
  const peerCount = usePeersStore((state) => state.targetPeers.length);

  if (isOffline) {
    return (
      <StatusLine
        title="Can’t reach the drop-to.me server yet"
        detail="Retrying…"
      />
    );
  }
  if (isRoomJoined) {
    return <StatusLine title={`${countDevices(peerCount)} found`} />;
  }

  return (
    <>
      <StatusLine
        title={
          isJoining && roomCode
            ? `Entering room ${roomCode}`
            : "Joining your network"
        }
        detail={
          isPatienceSpent && (
            <>
              Connection is taking longer than expected. Please check your
              network and{" "}
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="text-accent cursor-pointer underline underline-offset-4"
              >
                reload the page
              </button>
              .
            </>
          )
        }
      />
      <AnimationTimer
        className="animate-patience"
        onElapsed={() => setIsPatienceSpent(true)}
      />
    </>
  );
}
