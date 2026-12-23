import clsx from "clsx";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
}

export default function SectionHeading({
  children,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      className={clsx(
        "font-display text-heading font-semibold text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}
