import Icon from "@/components/Icons/Icon";
import { useStatsStore } from "@/stores/useStatsStore";
import { splitFileSize } from "@/utils/file.utils";
import StatisticItem from "./StatisticItem";

const SIZE_SIGNIFICANT_DIGITS = 3;

export default function Statistics() {
  const statistics = useStatsStore((state) => state.statistics);
  const size = splitFileSize(statistics.sizeTransferred);

  return (
    <section
      aria-label="Statistics"
      className="border-line px-gutter py-band border-t"
    >
      <dl className="mx-auto grid max-w-270 grid-cols-4 gap-x-6 gap-y-8 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-4.5">
        <StatisticItem
          icon={Icon.transfer}
          title="Data transferred"
          value={Number(size.value.toPrecision(SIZE_SIGNIFICANT_DIGITS))}
          unit={size.unit}
        />
        <StatisticItem
          icon={Icon.user}
          title="Users"
          value={statistics.users}
        />
        <StatisticItem
          icon={Icon.chat}
          title="Messages sent"
          value={statistics.messagesSent}
        />
        <StatisticItem
          icon={Icon.file}
          title="Files transferred"
          value={statistics.totalTransfers}
        />
      </dl>
    </section>
  );
}
