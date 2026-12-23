import clsx from "clsx";
import { notify } from "@/services/toastService";
import { useChatStore } from "@/stores/useChatStore";
import { MessageDelivery } from "@/types/message.t";
import { formatClockTime } from "@/utils/time.utils";
import FileAttachment from "./FileAttachment";

const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    notify.success("Text copied to clipboard!");
  } catch {
    notify.error("Failed to copy text.");
  }
};

export default function Messages() {
  const messages = useChatStore((state) => state.messages);

  return (
    // a reversed column keeps the scroll pinned to the latest message
    <div className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto overscroll-contain px-4 py-3">
      {messages.length === 0 ? (
        <p className="text-muted m-auto px-4 text-center text-sm">
          Retrieve messages and files received here.
        </p>
      ) : (
        <ol className="flex flex-col gap-3">
          {messages.map((message) =>
            message.system ? (
              <li key={message.id} className="text-muted self-center text-xs">
                {message.content}
              </li>
            ) : (
              <li
                key={message.id}
                className={clsx(
                  "grid max-w-4/5 gap-0.5",
                  message.received
                    ? "self-start"
                    : "justify-items-end self-end",
                  message.delivery === MessageDelivery.PENDING && "opacity-60",
                )}
              >
                <time className="text-muted text-xs tabular-nums">
                  {formatClockTime(message.timestamp)}
                </time>
                {message.file ? (
                  <FileAttachment
                    file={message.file}
                    isReceived={message.received}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => void copyToClipboard(message.content)}
                    className={clsx(
                      "text-label max-w-full cursor-pointer rounded-2xl px-3.25 py-2.25 text-left leading-snug wrap-anywhere max-md:min-h-11",
                      message.received
                        ? "bg-raised rounded-bl-md"
                        : "border-accent/55 rounded-br-md border",
                    )}
                  >
                    {message.content}
                  </button>
                )}
                {message.delivery === MessageDelivery.FAILED && (
                  <span className="text-alert text-xs">Not delivered</span>
                )}
              </li>
            ),
          )}
        </ol>
      )}
    </div>
  );
}
