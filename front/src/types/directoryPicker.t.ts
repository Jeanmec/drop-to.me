// the enum values are those of the File System Access API
export enum PickerMode {
  READ_WRITE = "readwrite",
}

export enum PickerStartFolder {
  DOWNLOADS = "downloads",
}

export interface DirectoryPickerOptions {
  mode: PickerMode;
  startIn: PickerStartFolder;
}

declare global {
  interface Window {
    showDirectoryPicker?: (
      options: DirectoryPickerOptions,
    ) => Promise<FileSystemDirectoryHandle>;
  }
}
