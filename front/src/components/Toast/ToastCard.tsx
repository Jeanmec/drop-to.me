import clsx from "clsx";
import type { ReactNode } from "react";

interface ToastCardProps {
  className: string;
  children: ReactNode;
}

export default function ToastCard({ className, children }: ToastCardProps) {
  return (
    <div
      className={clsx(
        "bg-panel text-ink shadow-float w-full rounded-2xl font-sans text-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
