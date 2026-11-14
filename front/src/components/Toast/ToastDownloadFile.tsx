import Icon from "@/components/Icons/Icon";
import CloseButton from "@/components/ui/CloseButton";
import { formatFileSize, getTruncatedFileName } from "@/utils/file.utils";
import ToastCard from "./ToastCard";

interface ToastDownloadFileProps {
  fileUrl: string;
  fileName: string;
  fileSize: number;
  onDismiss: () => void;
}

export default function ToastDownloadFile({
  fileUrl,
  fileName,
  fileSize,
  onDismiss,
}: ToastDownloadFileProps) {
  const { displayName, isTruncated } = getTruncatedFileName(fileName);

  return (
    <ToastCard className="flex items-center gap-0.5 py-3 pr-1.5 pl-4">
      <span className="mr-2.5 grid min-w-0 flex-1">
        <b className="font-semibold">You receive a file</b>
        <span
          className="text-muted text-caption truncate"
          title={isTruncated ? fileName : undefined}
        >
          {displayName}
        </span>
        <span className="text-muted text-caption tabular-nums">
          {formatFileSize(fileSize)}
        </span>
      </span>

      <a
        href={fileUrl}
        download={fileName}
        onClick={onDismiss}
        aria-label={`Download ${fileName}`}
        className="bg-primary text-on-primary hover:bg-primary-hover text-caption flex min-h-9.5 shrink-0 items-center gap-1.5 rounded-full px-3.5 font-semibold max-md:min-h-11"
      >
        <Icon.download className="size-3.75" />
        Download
      </a>

      <CloseButton label="Close notification" onClick={onDismiss} />
    </ToastCard>
  );
}
