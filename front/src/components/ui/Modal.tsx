import {
  useId,
  type MouseEvent,
  type ReactNode,
  type RefCallback,
} from "react";
import CloseButton from "@/components/ui/CloseButton";
import { useOverlayClose } from "@/hooks/useOverlayClose";

interface ModalProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const openAsModal: RefCallback<HTMLDialogElement> = (dialog) => {
  if (!dialog) {
    return;
  }
  dialog.showModal();
  // showModal hands the focus to the first control of the dialog, the close button
  dialog.querySelector("input")?.focus();
  return () => dialog.close();
};

export default function Modal({
  title,
  isOpen,
  onClose,
  children,
}: ModalProps) {
  const titleId = useId();
  useOverlayClose(isOpen, onClose);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <dialog
      ref={openAsModal}
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={handleBackdropClick}
      className="bg-panel text-ink shadow-sheet backdrop:bg-scrim ease-settle m-auto max-h-5/6 w-110 rounded-3xl p-0 transition duration-300 open:flex max-md:mb-0 max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:starting:translate-y-full md:starting:scale-95 md:starting:opacity-0"
    >
      <div className="max-md:pb-safe-bottom flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between gap-3 pt-3.5 pr-2.5 pb-1.5 pl-5.5">
          <h2 id={titleId} className="font-display text-lg font-semibold">
            {title}
          </h2>
          <CloseButton label="Close" onClick={onClose} />
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5.5 pt-1.5 pb-5.5">
          {children}
        </div>
      </div>
    </dialog>
  );
}
