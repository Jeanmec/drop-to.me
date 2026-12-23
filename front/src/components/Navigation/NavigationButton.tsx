import type { ReactNode } from "react";
import type { IconType } from "react-icons";

interface NavigationButtonProps {
  icon: IconType;
  onClick: () => void;
  children: ReactNode;
}

export default function NavigationButton({
  icon: ButtonIcon,
  onClick,
  children,
}: NavigationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      className="md:bg-raised md:hover:bg-raised-hover md:text-label max-md:text-muted relative flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap max-md:min-h-14 max-md:flex-col max-md:gap-0.75 max-md:text-xs md:min-h-11 md:min-w-30 md:gap-2.25 md:pr-4 md:pl-3.25"
    >
      <ButtonIcon className="md:text-accent max-md:size-5.5 md:size-5" />
      {children}
    </button>
  );
}
