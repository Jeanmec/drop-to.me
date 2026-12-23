import Modal from "@/components/ui/Modal";
import DeviceList from "./DeviceList";

interface DevicesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DevicesModal({ isOpen, onClose }: DevicesModalProps) {
  return (
    <Modal title="Connected devices" isOpen={isOpen} onClose={onClose}>
      <DeviceList />
    </Modal>
  );
}
