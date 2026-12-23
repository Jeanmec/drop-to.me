import type { MouseEvent, ReactNode } from "react";
import Icon from "@/components/Icons/Icon";

interface SettingsLinkProps {
  href: string;
  isNewTab?: boolean;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
}

export default function SettingsLink({
  href,
  isNewTab = false,
  onClick,
  children,
}: SettingsLinkProps) {
  return (
    <a
      href={href}
      target={isNewTab ? "_blank" : undefined}
      onClick={onClick}
      className="border-line text-label flex min-h-13 items-center justify-between border-t font-semibold"
    >
      {children}
      <Icon.chevronRight className="text-muted size-4.5" />
    </a>
  );
}
