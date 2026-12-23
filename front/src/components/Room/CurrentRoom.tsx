import Button from "@/components/ui/Button";
import { notify } from "@/services/toastService";
import { useRoomStore } from "@/stores/useRoomStore";

interface CurrentRoomProps {
  roomCode: string;
  onLeave: () => void;
}

export default function CurrentRoom({ roomCode, onLeave }: CurrentRoomProps) {
  const setRoomCode = useRoomStore((state) => state.setRoomCode);

  const handleLeave = () => {
    setRoomCode(null);
    onLeave();
    notify.info(
      "You left the room. You’re back with the devices on your network.",
    );
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <p className="font-display text-3xl font-bold tracking-widest tabular-nums">
        {roomCode}
      </p>
      <Button onClick={handleLeave} aria-label="Leave room">
        Leave
      </Button>
    </div>
  );
}
