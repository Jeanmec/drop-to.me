import { useIsOffline } from "@/hooks/useIsOffline";
import { usePeersStore } from "@/stores/usePeersStore";
import { useSessionStore } from "@/stores/useSessionStore";
import { HubMode } from "@/types/hub.t";
import { RadarMode } from "@/types/radar.t";

export function useRadarMode(hubMode: HubMode): RadarMode {
  const isRoomJoined = useSessionStore((state) => state.isRoomJoined);
  const isOffline = useIsOffline();
  const isReceiving = usePeersStore((state) =>
    state.targetPeers.some((peer) => peer.isReceiving),
  );

  if (hubMode === HubMode.BLOCKED || isOffline || !isRoomJoined) {
    return RadarMode.SILENT;
  }
  if (hubMode === HubMode.DROPPING) {
    return RadarMode.DROPPING;
  }
  if (isReceiving) {
    return RadarMode.RECEIVING;
  }
  switch (hubMode) {
    case HubMode.SENT:
      return RadarMode.DELIVERED;
    case HubMode.ALONE:
      return RadarMode.SEARCHING;
    default:
      return RadarMode.CALLING;
  }
}
