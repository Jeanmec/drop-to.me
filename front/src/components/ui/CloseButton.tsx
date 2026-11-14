import clsx from "clsx";
import Icon from "@/components/Icons/Icon";

interface CloseButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

export default function CloseButton({
  label,
  onClick,
  className,
}: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={clsx(
        "text-muted hover:bg-accent/10 hover:text-ink grid size-11 shrink-0 cursor-pointer place-items-center rounded-full",
        className,
      )}
    >
      <Icon.close className="size-5" />
    </button>
  );
}
