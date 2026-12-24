import NumberFlow from "@number-flow/react";
import type { IconType } from "react-icons";

const NO_BREAK_SPACE = "\u00A0";
const SPIN_DURATION_MS = 750;

interface StatisticItemProps {
  icon: IconType;
  title: string;
  value: number;
  unit?: string;
}

export default function StatisticItem({
  icon: StatisticIcon,
  title,
  value,
  unit,
}: StatisticItemProps) {
  return (
    <div className="relative flex flex-col pl-12 max-md:flex-row max-md:items-center max-md:justify-between max-md:pl-9.5">
      <dt className="text-body text-label">
        <StatisticIcon className="text-accent stroke-thin absolute top-1/2 left-0 size-8 -translate-y-1/2 max-md:size-6" />
        {title}
      </dt>
      <dd className="font-display text-figure -my-1.25 font-semibold whitespace-nowrap tabular-nums max-md:text-2xl">
        <NumberFlow
          spinTiming={{ duration: SPIN_DURATION_MS }}
          value={value}
          suffix={unit && NO_BREAK_SPACE + unit}
        />
      </dd>
    </div>
  );
}
