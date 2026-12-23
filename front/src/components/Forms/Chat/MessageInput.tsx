import { useState, type FormEvent } from "react";
import Icon from "@/components/Icons/Icon";
import { sendMessageToTargets } from "@/services/peer/chatMessenger";
import { selectHasReachablePeer, usePeersStore } from "@/stores/usePeersStore";
import {
  selectIsReconnecting,
  useSessionStore,
} from "@/stores/useSessionStore";

export default function MessageInput() {
  const [message, setMessage] = useState("");
  const isAlone = usePeersStore((state) => state.targetPeers.length === 0);
  const canSend = usePeersStore(selectHasReachablePeer);
  const isReconnecting = useSessionStore(selectIsReconnecting);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = message.trim();
    if (content && sendMessageToTargets(content)) {
      setMessage("");
    }
  };

  if (!canSend) {
    return (
      <p
        role="status"
        className="border-line text-muted grid h-15 shrink-0 place-items-center border-t px-4 text-center text-sm"
      >
        {isAlone && !isReconnecting
          ? "Can’t send messages while alone."
          : "Waiting for reconnection…"}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-line flex shrink-0 items-center gap-2.5 border-t px-3.5 pt-2.5 pb-3"
    >
      <input
        type="text"
        className="bg-well border-line-strong placeholder:text-muted/75 h-11.5 min-w-0 flex-1 rounded-full border px-4"
        placeholder="Your message here"
        aria-label="Message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
      <button
        type="submit"
        aria-label="Send message"
        className="bg-primary text-on-primary hover:bg-primary-hover grid size-11.5 shrink-0 cursor-pointer place-items-center rounded-full"
      >
        <Icon.send className="size-5" />
      </button>
    </form>
  );
}
