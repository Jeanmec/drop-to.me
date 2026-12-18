import ProgressBar from "@/components/ui/ProgressBar";
import { getTruncatedFileName } from "@/utils/file.utils";
import { formatRemainingTime } from "@/utils/time.utils";
import ToastCard from "./ToastCard";

interface ToastFileTransferProps {
  fileName: string;
  progress: number; // 0-100
  remainingSeconds: number | null;
}

export default function ToastFileTransfer({
  fileName,
  progress,
  remainingSeconds,
}: ToastFileTransferProps) {
  const { displayName, isTruncated } = getTruncatedFileName(fileName);

  return (
    <ToastCard className="grid px-4 pt-3 pb-3.5 tabular-nums">
      <b className="font-semibold">
        Receiving <span aria-hidden>{progress}%</span>
      </b>
      <span className="text-muted text-caption flex justify-between gap-3">
        <span className="truncate" title={isTruncated ? fileName : undefined}>
          {displayName}
        </span>
        {remainingSeconds !== null && (
          <span className="shrink-0" aria-hidden>
            {formatRemainingTime(remainingSeconds)} left
          </span>
        )}
      </span>
      <ProgressBar
        value={progress}
        label={`Receiving ${fileName}`}
        className="mt-2"
      />
    </ToastCard>
  );
}
