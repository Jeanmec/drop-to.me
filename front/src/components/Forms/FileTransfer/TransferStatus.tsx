import AnimationTimer from "@/components/ui/AnimationTimer";
import ProgressBar from "@/components/ui/ProgressBar";
import StatusLine from "@/components/ui/StatusLine";
import { giveUpWaiting } from "@/services/transferService";
import { useTransferStore } from "@/stores/useTransferStore";
import { TransferPhase } from "@/types/transfer.t";
import { getTruncatedFileName } from "@/utils/file.utils";
import { countDevices } from "@/utils/peer.utils";

export default function TransferStatus() {
  const {
    phase,
    zippedFileCount,
    waitingMessage,
    fileName,
    progress,
    deliveredCount,
    reset,
  } = useTransferStore();

  switch (phase) {
    case TransferPhase.IDLE:
      return null;
    case TransferPhase.ZIPPING:
      return <StatusLine title={`Zipping ${zippedFileCount} files…`} />;
    case TransferPhase.WAITING:
      return (
        <>
          <StatusLine title={waitingMessage} />
          <AnimationTimer
            className="animate-peer-wait"
            onElapsed={giveUpWaiting}
          />
        </>
      );
    case TransferPhase.SENDING: {
      const { displayName, isTruncated } = getTruncatedFileName(fileName);
      return (
        <StatusLine
          title={
            <>
              Sending <span aria-hidden>{progress}%</span>
            </>
          }
          detail={
            <span title={isTruncated ? fileName : undefined}>
              {displayName}
            </span>
          }
        >
          <ProgressBar
            value={progress}
            label="Sending progress"
            className="mt-2 w-75 max-w-full"
          />
        </StatusLine>
      );
    }
    case TransferPhase.DONE:
      return (
        <>
          <StatusLine
            isSuccess
            title={`Sent to ${countDevices(deliveredCount)}`}
          />
          <AnimationTimer className="animate-sent" onElapsed={reset} />
        </>
      );
  }
}
