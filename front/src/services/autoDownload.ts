import { notify } from "@/services/toastService";
import { useAutoDownloadStore } from "@/stores/useAutoDownloadStore";
import { PickerMode, PickerStartFolder } from "@/types/directoryPicker.t";
import { getTruncatedFileName, splitFileName } from "@/utils/file.utils";

let pendingSave = Promise.resolve();

const downloadFile = (fileUrl: string, fileName: string): void => {
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  link.click();
};

const isTaken = (
  folder: FileSystemDirectoryHandle,
  fileName: string,
): Promise<boolean> =>
  folder.getFileHandle(fileName).then(
    () => true,
    () => false,
  );

const freeFileName = async (
  folder: FileSystemDirectoryHandle,
  fileName: string,
): Promise<string> => {
  const { baseName, extension } = splitFileName(fileName);
  let copy = 0;
  let candidate = fileName;
  while (await isTaken(folder, candidate)) {
    copy += 1;
    candidate = `${baseName} (${copy})${extension}`;
  }
  return candidate;
};

const writeToFolder = async (
  folder: FileSystemDirectoryHandle,
  fileName: string,
  data: Blob,
): Promise<string> => {
  const savedName = await freeFileName(folder, fileName);
  const fileHandle = await folder.getFileHandle(savedName, { create: true });
  await data.stream().pipeTo(await fileHandle.createWritable());
  return savedName;
};

export const enableAutoDownload = async (): Promise<void> => {
  const { enable } = useAutoDownloadStore.getState();
  if (!window.showDirectoryPicker) {
    enable(null);
    return;
  }

  const folder = await window
    .showDirectoryPicker({
      mode: PickerMode.READ_WRITE,
      startIn: PickerStartFolder.DOWNLOADS,
    })
    .catch(() => null);
  if (folder) {
    enable(folder);
  }
};

export const disableAutoDownload = (): void => {
  useAutoDownloadStore.getState().disable();
};

export const saveReceivedFile = (
  fileName: string,
  data: Blob,
  fileUrl: string,
): void => {
  const { folder } = useAutoDownloadStore.getState();
  if (!folder) {
    downloadFile(fileUrl, fileName);
    return;
  }

  pendingSave = pendingSave
    .then(() => writeToFolder(folder, fileName, data))
    .then(
      (savedName) =>
        notify.success(
          `${getTruncatedFileName(savedName).displayName} saved to ${folder.name}`,
        ),
      () => downloadFile(fileUrl, fileName),
    );
};
