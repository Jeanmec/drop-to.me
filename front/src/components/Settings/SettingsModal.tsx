import type { MouseEvent } from "react";
import Modal from "@/components/ui/Modal";
import AutoDownloadSwitch from "./AutoDownloadSwitch";
import SettingsLink from "./SettingsLink";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const showSection = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const { hash } = event.currentTarget;
    // the section takes the place of the dialog in the history
    window.history.replaceState(null, "", hash);
    document.querySelector(hash)?.scrollIntoView();
    onClose();
  };

  return (
    <Modal title="Settings" isOpen={isOpen} onClose={onClose}>
      <AutoDownloadSwitch />
      <SettingsLink href="#how" onClick={showSection}>
        How does it work?
      </SettingsLink>
      <SettingsLink href="#questions" onClick={showSection}>
        Questions
      </SettingsLink>
      <SettingsLink href="/terms" isNewTab>
        Terms of use
      </SettingsLink>
    </Modal>
  );
}
