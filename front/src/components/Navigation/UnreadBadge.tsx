import { countUnreadMessages } from "@/utils/message.utils";

interface UnreadBadgeProps {
  count: number;
}

export default function UnreadBadge({ count }: UnreadBadgeProps) {
  return (
    <>
      <span
        aria-hidden
        className="bg-accent text-on-primary text-micro grid h-4.75 min-w-4.75 place-items-center rounded-full px-1.25 leading-none font-bold tabular-nums max-md:absolute max-md:top-1.25 max-md:left-1/2 max-md:ml-1.25"
      >
        {count}
      </span>
      <span className="sr-only">{countUnreadMessages(count)}</span>
    </>
  );
}
