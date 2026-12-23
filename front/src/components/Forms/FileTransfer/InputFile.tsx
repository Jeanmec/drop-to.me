import { useEffect, type ReactNode } from "react";
import { useDropzone } from "react-dropzone";

interface InputFileProps {
  onFilesSelected: (files: File[]) => void;
  onChoosingChange: (isChoosing: boolean) => void;
  disabled: boolean;
  hasRecipient: boolean;
  children: ReactNode;
}

export default function InputFile({
  onFilesSelected,
  onChoosingChange,
  disabled,
  hasRecipient,
  children,
}: InputFileProps) {
  // a file the Android picker returns after the last peer left must still reach onDrop
  const { getRootProps, getInputProps, inputRef } = useDropzone({
    onDrop: (files) => {
      onChoosingChange(false);
      onFilesSelected(files);
    },
    onFileDialogOpen: () => onChoosingChange(true),
    disabled,
    noClick: !hasRecipient,
    noKeyboard: true,
    multiple: true,
  });

  // onFileDialogCancel fires on window focus, which Android gives back when a permission prompt closes, before the picker opens
  useEffect(() => {
    const input = inputRef.current;
    const endChoice = () => onChoosingChange(false);
    input?.addEventListener("cancel", endChoice);
    return () => input?.removeEventListener("cancel", endChoice);
  }, [inputRef, onChoosingChange]);

  return (
    <div {...getRootProps()}>
      {children}
      <input {...getInputProps()} className="hidden" />
    </div>
  );
}
