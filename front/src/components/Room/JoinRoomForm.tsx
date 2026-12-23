import { getRoomCodeProblem, normalizeRoomCode } from "@droptome/shared";
import clsx from "clsx";
import { useState, type FormEvent } from "react";
import Icon from "@/components/Icons/Icon";
import Button from "@/components/ui/Button";
import { notify } from "@/services/toastService";
import { useRoomStore } from "@/stores/useRoomStore";
import { describeRoomCodeProblem } from "@/utils/room.utils";

const ROOM_CODE_LENGTH = 6;

interface JoinRoomFormProps {
  onClose: () => void;
}

export default function JoinRoomForm({ onClose }: JoinRoomFormProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const setRoomCode = useRoomStore((state) => state.setRoomCode);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const roomCode = normalizeRoomCode(code);
    const problem = getRoomCodeProblem(roomCode);
    if (problem !== null) {
      setError(describeRoomCodeProblem(problem));
      return;
    }

    setRoomCode(roomCode);
    onClose();
    notify.info(`Entering room ${roomCode}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="join-code" className="text-muted mb-2 block text-sm">
        Room code (6 characters)
      </label>
      <input
        id="join-code"
        type="text"
        value={code}
        onChange={(event) => {
          setCode(event.target.value.toUpperCase().slice(0, ROOM_CODE_LENGTH));
          setError(null);
        }}
        placeholder="ABC123"
        maxLength={ROOM_CODE_LENGTH}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        aria-invalid={error !== null}
        aria-describedby={error ? "join-code-error" : undefined}
        className={clsx(
          "bg-well placeholder:text-muted/75 h-13.5 w-full rounded-2xl border px-4 text-xl font-semibold tracking-widest",
          error ? "border-alert" : "border-line-strong",
        )}
      />
      {error && (
        <p
          id="join-code-error"
          role="alert"
          className="text-alert mt-2 flex items-center gap-1.75 text-sm"
        >
          <Icon.exclamation className="size-4.25 shrink-0" />
          {error}
        </p>
      )}

      <div className="mt-4.5 flex gap-2.5">
        <Button onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button isPrimary type="submit" className="flex-1">
          Enter
        </Button>
      </div>
    </form>
  );
}
