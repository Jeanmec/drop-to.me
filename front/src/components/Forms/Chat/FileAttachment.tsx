import clsx from "clsx";
import type { TMessageFile } from "@/types/message.t";
import { formatFileSize, getTruncatedFileName } from "@/utils/file.utils";

const ATTACHMENT_NAME_MAX_LENGTH = 20;

interface FileAttachmentProps {
  file: TMessageFile;
  isReceived: boolean;
}

export default function FileAttachment({
  file,
  isReceived,
}: FileAttachmentProps) {
  const { displayName, isTruncated } = getTruncatedFileName(
    file.fileName,
    ATTACHMENT_NAME_MAX_LENGTH,
  );
  const className = clsx(
    "grid rounded-2xl px-3.25 py-2.25 text-left",
    isReceived
      ? "bg-raised rounded-bl-md"
      : "border-accent/55 rounded-br-md border",
  );
  const content = (
    <>
      <span
        className="text-label font-semibold"
        title={isTruncated ? file.fileName : undefined}
      >
        {displayName}
      </span>
      <span className="text-muted text-xs tabular-nums">
        {formatFileSize(file.fileSize)}
      </span>
    </>
  );

  if (!file.fileUrl) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={file.fileUrl}
      download={file.fileName}
      aria-label={`Download ${file.fileName}`}
      className={className}
    >
      {content}
    </a>
  );
}
