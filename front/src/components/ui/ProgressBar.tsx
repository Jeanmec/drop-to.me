import clsx from "clsx";
import { COMPLETE_PERCENT } from "@/utils/percent.utils";

interface ProgressBarProps {
  value: number;
  label: string;
  className?: string;
}

export default function ProgressBar({
  value,
  label,
  className,
}: ProgressBarProps) {
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={COMPLETE_PERCENT}
      className={clsx(
        "bg-accent/15 block h-1 overflow-hidden rounded-full",
        className,
      )}
    >
      <span className="bg-accent block h-full" style={{ width: `${value}%` }} />
    </span>
  );
}
