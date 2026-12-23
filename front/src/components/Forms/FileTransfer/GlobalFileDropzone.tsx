import clsx from "clsx";
import { useDropzone } from "react-dropzone";

interface GlobalFileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  isDropTarget: boolean;
}

export default function GlobalFileDropzone({
  onFilesSelected,
  isDropTarget,
}: GlobalFileDropzoneProps) {
  const { getRootProps } = useDropzone({
    onDrop: onFilesSelected,
    noClick: true,
    noKeyboard: true,
    multiple: true,
    disabled: !isDropTarget,
  });

  return (
    <div
      {...getRootProps()}
      className={clsx(
        "fixed inset-0 z-20",
        isDropTarget ? "pointer-events-auto" : "pointer-events-none",
      )}
    />
  );
}
