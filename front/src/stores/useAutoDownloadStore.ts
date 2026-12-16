import { create } from "zustand";

interface AutoDownloadStore {
  isEnabled: boolean;
  // null: received files go through the browser's downloads
  folder: FileSystemDirectoryHandle | null;
  enable: (folder: FileSystemDirectoryHandle | null) => void;
  disable: () => void;
}

export const useAutoDownloadStore = create<AutoDownloadStore>((set) => ({
  isEnabled: false,
  folder: null,

  enable: (folder) => set({ isEnabled: true, folder }),

  disable: () => set({ isEnabled: false, folder: null }),
}));
