import TransferStatus from "@/components/Forms/FileTransfer/TransferStatus";
import StatusLine from "@/components/ui/StatusLine";
import { isPeerPresent, usePeersStore } from "@/stores/usePeersStore";
import { HubMode } from "@/types/hub.t";
import { countDevices } from "@/utils/peer.utils";
import LinkingStatus from "./LinkingStatus";

interface SessionStatusProps {
  mode: HubMode;
}

export default function SessionStatus({ mode }: SessionStatusProps) {
  const presentCount = usePeersStore(
    (state) => state.targetPeers.filter(isPeerPresent).length,
  );

  switch (mode) {
    case HubMode.BLOCKED:
      return (
        <StatusLine
          title="Disconnected"
          detail="drop-to.me can’t connect from this browser. Reload the page to try again."
        />
      );
    case HubMode.LINKING:
      return <LinkingStatus />;
    case HubMode.ALONE:
      return (
        <StatusLine
          title="You are alone"
          detail="Waiting for someone to join your network"
        />
      );
    case HubMode.READY:
      return <StatusLine title={`${countDevices(presentCount)} connected`} />;
    case HubMode.DROPPING:
      return <StatusLine title="Release the files to send them" />;
    case HubMode.BUSY:
    case HubMode.SENT:
      return <TransferStatus />;
  }
}
