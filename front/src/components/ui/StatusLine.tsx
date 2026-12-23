import clsx from "clsx";
import type { ReactNode } from "react";
import QuietZone from "@/components/ui/QuietZone";

interface StatusLineProps {
  title: ReactNode;
  detail?: ReactNode;
  isSuccess?: boolean;
  children?: ReactNode;
}

export default function StatusLine({
  title,
  detail,
  isSuccess = false,
  children,
}: StatusLineProps) {
  return (
    <QuietZone className="grid justify-items-center gap-0.75 tabular-nums">
      <b
        className={clsx(
          "max-md:text-lead text-lg leading-snug font-semibold",
          isSuccess && "text-success",
        )}
      >
        {title}
      </b>
      {detail && (
        <span className="text-muted text-label leading-snug wrap-anywhere max-md:text-sm">
          {detail}
        </span>
      )}
      {children}
    </QuietZone>
  );
}
