import ProgressBar from "@/components/ui/ProgressBar";
import { getTruncatedFileName } from "@/utils/file.utils";
import ToastCard from "./ToastCard";

interface ToastFileTransferProps {
  fileName: string;
  progress: number; // 0-100
}

export default function ToastFileTransfer({
  fileName,
  progress,
}: ToastFileTransferProps) {
  const { displayName, isTruncated } = getTruncatedFileName(fileName);

  return (
    <ToastCard className="grid px-4 pb-3.5 pt-3 tabular-nums">
      <b className="font-semibold">
        Receiving <span aria-hidden>{progress}%</span>
      </b>
      <span
        className="text-muted text-caption truncate"
        title={isTruncated ? fileName : undefined}
      >
        {displayName}
      </span>
      <ProgressBar
        value={progress}
        label={`Receiving ${fileName}`}
        className="mt-2"
      />
    </ToastCard>
  );
}
