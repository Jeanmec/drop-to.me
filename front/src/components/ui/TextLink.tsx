import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  isNewTab?: boolean;
  children: ReactNode;
}

export default function TextLink({
  href,
  isNewTab = false,
  children,
}: TextLinkProps) {
  return (
    <a
      href={href}
      target={isNewTab ? "_blank" : undefined}
      rel={isNewTab ? "noopener noreferrer" : undefined}
      className="text-muted decoration-accent/45 hover:text-ink hover:decoration-accent inline-flex min-h-11 items-center rounded-xl px-2.5 text-sm underline underline-offset-4"
    >
      {children}
    </a>
  );
}
