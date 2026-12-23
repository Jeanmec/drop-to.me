import GlobalFileDropzone from "@/components/Forms/FileTransfer/GlobalFileDropzone";
import InputFile from "@/components/Forms/FileTransfer/InputFile";
import Hub from "@/components/Hub/Hub";
import { useScreenWakeLock } from "@/hooks/useScreenWakeLock";
import { refreshSession } from "@/services/session";
import { announceFileChoice } from "@/services/socketService";
import { sendFiles } from "@/services/transferService";
import { useAutoDownloadStore } from "@/stores/useAutoDownloadStore";
import { usePeersStore } from "@/stores/usePeersStore";
import { HubMode } from "@/types/hub.t";
import type { RadarMode } from "@/types/radar.t";

interface FileTransferProps {
  mode: HubMode;
  radarMode: RadarMode;
}

// a page that Android froze behind its file picker rejoins its room before it sends
const handleFilesSelected = (files: File[]): void => {
  refreshSession();
  void sendFiles(files);
};

// Stays mounted while the user is alone: unmounting would detach the file input
// while the native picker is open (Android backgrounds the page), losing the selection.
export default function FileTransfer({ mode, radarMode }: FileTransferProps) {
  const hasTransfer = usePeersStore((state) =>
    state.targetPeers.some((peer) => peer.isSending || peer.isReceiving),
  );
  const isAutoDownloadEnabled = useAutoDownloadStore(
    (state) => state.isEnabled,
  );
  useScreenWakeLock(isAutoDownloadEnabled || hasTransfer);

  return (
    <>
      <GlobalFileDropzone
        onFilesSelected={handleFilesSelected}
        isDropTarget={mode === HubMode.DROPPING}
      />
      <InputFile
        onFilesSelected={handleFilesSelected}
        onChoosingChange={announceFileChoice}
        disabled={mode === HubMode.BUSY}
        hasRecipient={mode === HubMode.READY || mode === HubMode.SENT}
      >
        <Hub mode={mode} radarMode={radarMode} />
      </InputFile>
    </>
  );
}
