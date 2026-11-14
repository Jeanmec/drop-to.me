import type { ReactNode } from "react";

interface InlineLinkProps {
  href: string;
  children: ReactNode;
}

export default function InlineLink({ href, children }: InlineLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent hover:text-ink underline underline-offset-4"
    >
      {children}
    </a>
  );
}
