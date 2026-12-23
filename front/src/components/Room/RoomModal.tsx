import Modal from "@/components/ui/Modal";
import { useRoomStore } from "@/stores/useRoomStore";
import { useSessionStore } from "@/stores/useSessionStore";
import CurrentRoom from "./CurrentRoom";
import JoinRoomForm from "./JoinRoomForm";

interface RoomModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RoomModal({ isOpen, onClose }: RoomModalProps) {
  const roomCode = useRoomStore((state) => state.roomCode);
  const ip = useSessionStore((state) => state.ip);

  return (
    <Modal
      title={roomCode ? "Room" : "Enter a room"}
      isOpen={isOpen}
      onClose={onClose}
    >
      {roomCode ? (
        <CurrentRoom roomCode={roomCode} onLeave={onClose} />
      ) : (
        <JoinRoomForm onClose={onClose} />
      )}
      {ip && (
        <p className="border-line text-muted mt-5 flex min-h-12 items-end justify-between gap-3 border-t text-sm">
          Your IP
          <b className="text-ink font-semibold tabular-nums">{ip}</b>
        </p>
      )}
    </Modal>
  );
}
