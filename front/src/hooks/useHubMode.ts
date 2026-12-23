import { useIsFileDragged } from "@/hooks/useIsFileDragged";
import { useIsOffline } from "@/hooks/useIsOffline";
import { isPeerPresent, usePeersStore } from "@/stores/usePeersStore";
import { useSessionStore } from "@/stores/useSessionStore";
import {
  selectIsTransferLocked,
  useTransferStore,
} from "@/stores/useTransferStore";
import { HubMode } from "@/types/hub.t";
import { TransferPhase } from "@/types/transfer.t";

export function useHubMode(): HubMode {
  const isBrowserUnsupported = useSessionStore(
    (state) => state.isBrowserUnsupported,
  );
  const isRoomJoined = useSessionStore((state) => state.isRoomJoined);
  const isOffline = useIsOffline();
  const hasPeer = usePeersStore((state) => state.targetPeers.length > 0);
  const hasPresentPeer = usePeersStore((state) =>
    state.targetPeers.some(isPeerPresent),
  );
  const isTransferLocked = useTransferStore(selectIsTransferLocked);
  const isTransferDone = useTransferStore(
    (state) => state.phase === TransferPhase.DONE,
  );
  const isFileDragged = useIsFileDragged();
  const isCutOff = isOffline || !isRoomJoined;

  if (isBrowserUnsupported) {
    return HubMode.BLOCKED;
  }
  if (isTransferLocked) {
    return HubMode.BUSY;
  }
  if (isFileDragged && hasPeer && !isCutOff) {
    return HubMode.DROPPING;
  }
  if (isTransferDone) {
    return HubMode.SENT;
  }
  if (isCutOff) {
    return HubMode.LINKING;
  }
  if (!hasPeer) {
    return HubMode.ALONE;
  }
  return hasPresentPeer ? HubMode.READY : HubMode.LINKING;
}
