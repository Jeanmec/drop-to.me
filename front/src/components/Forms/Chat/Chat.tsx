import clsx from "clsx";
import type { RefCallback } from "react";
import CloseButton from "@/components/ui/CloseButton";
import { useOverlayClose } from "@/hooks/useOverlayClose";
import { useChatStore } from "@/stores/useChatStore";
import { countUnreadMessages } from "@/utils/message.utils";
import MessageInput from "./MessageInput";
import Messages from "./Messages";

const holdFocus: RefCallback<HTMLDialogElement> = (dialog) => {
  const opener = document.activeElement;
  dialog?.focus();
  return () => {
    if (opener instanceof HTMLElement) {
      opener.focus({ preventScroll: true });
    }
  };
};

export default function Chat() {
  const isChatOpen = useChatStore((state) => state.isChatOpen);
  const unreadCount = useChatStore((state) => state.unreadCount);
  const closeChat = useChatStore((state) => state.closeChat);
  useOverlayClose(isChatOpen, closeChat);

  return (
    <>
      <span role="status" className="sr-only">
        {unreadCount > 0 ? countUnreadMessages(unreadCount) : ""}
      </span>
      <div
        aria-hidden
        onClick={closeChat}
        className={clsx(
          "bg-scrim fixed inset-0 z-40 cursor-pointer transition-opacity duration-300",
          isChatOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div className="pointer-events-none fixed inset-6 z-50 flex items-end justify-end max-md:inset-0">
        <dialog
          ref={isChatOpen ? holdFocus : undefined}
          open={isChatOpen}
          tabIndex={-1}
          aria-label="Chat"
          className={clsx(
            "bg-panel text-ink shadow-sheet ease-settle max-md:pb-safe-bottom pointer-events-auto static m-0 h-135 max-h-full w-97.5 max-w-full flex-col rounded-3xl p-0 transition transition-discrete duration-300 outline-none max-md:h-4/5 max-md:w-full max-md:rounded-b-none",
            isChatOpen
              ? "flex starting:translate-y-5 starting:opacity-0 max-md:starting:translate-y-full max-md:starting:opacity-100"
              : "translate-y-5 opacity-0 max-md:translate-y-full max-md:opacity-100",
          )}
        >
          <div className="flex items-center justify-between gap-3 pt-3.5 pr-2.5 pb-1.5 pl-5.5">
            <b className="font-display text-lg font-semibold">Chat</b>
            <CloseButton label="Close chat" onClick={closeChat} />
          </div>
          <Messages />
          <MessageInput />
        </dialog>
      </div>
    </>
  );
}
