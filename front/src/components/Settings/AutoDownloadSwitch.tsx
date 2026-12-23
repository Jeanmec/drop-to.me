import type { ChangeEvent } from "react";
import {
  disableAutoDownload,
  enableAutoDownload,
} from "@/services/autoDownload";
import { useAutoDownloadStore } from "@/stores/useAutoDownloadStore";

const handleAutoDownloadChange = (
  event: ChangeEvent<HTMLInputElement>,
): void => {
  if (event.target.checked) {
    void enableAutoDownload();
  } else {
    disableAutoDownload();
  }
};

export default function AutoDownloadSwitch() {
  const isEnabled = useAutoDownloadStore((state) => state.isEnabled);
  const folder = useAutoDownloadStore((state) => state.folder);

  return (
    <label className="flex cursor-pointer flex-wrap items-center justify-between gap-x-3.5 gap-y-1 pb-4">
      <span className="text-label font-semibold">Automatic download</span>
      <span className="relative flex">
        <input
          type="checkbox"
          role="switch"
          checked={isEnabled}
          onChange={handleAutoDownloadChange}
          className="peer border-line-strong bg-raised checked:border-primary checked:bg-primary h-7.5 w-12.5 cursor-pointer appearance-none rounded-full border transition-colors"
        />
        <span
          aria-hidden
          className="bg-muted peer-checked:bg-flare pointer-events-none absolute top-0.75 left-0.75 size-6 rounded-full transition peer-checked:translate-x-5"
        />
      </span>
      <span className="text-muted text-caption w-full leading-normal">
        Download files as soon as they arrive.{" "}
        {folder && `Files are saved to “${folder.name}”. `}
        This screen stays on while automatic download is on.
      </span>
    </label>
  );
}
