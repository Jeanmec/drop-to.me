import clsx from "clsx";
import Icon from "@/components/Icons/Icon";
import type { TDevice } from "@/schemas/device.schema";
import { PeerActivity } from "@/types/peer.t";
import { describeActivity, isPeerTransferring } from "@/utils/peer.utils";
import DeviceIcon from "./DeviceIcon";

interface DeviceRowProps {
  name: string;
  device: TDevice | undefined;
  activity: PeerActivity;
  progress: number; // 0-100
}

export default function DeviceRow({
  name,
  device,
  activity,
  progress,
}: DeviceRowProps) {
  const isSent = activity === PeerActivity.SENT;
  const isTransferring = isPeerTransferring(activity);

  return (
    <li className="relative flex min-h-15.5 items-center gap-3 py-2.5">
      <span className="bg-raised grid size-9 shrink-0 place-items-center rounded-full">
        <DeviceIcon kind={device?.kind} className="size-4.5" />
      </span>
      <span className="grid min-w-0 flex-1 leading-tight">
        <b className="truncate text-sm font-semibold" title={name}>
          {name}
        </b>
        <span className="text-muted truncate text-xs">
          {describeActivity(activity, device)}
        </span>
      </span>
      {isTransferring && (
        <span className="text-accent text-caption font-semibold tabular-nums">
          {progress}%
        </span>
      )}
      {isSent && <Icon.check className="text-success size-4" />}
      {(isTransferring || isSent) && (
        <span
          className={clsx(
            "absolute bottom-0 left-0 h-0.5",
            isSent ? "bg-success" : "bg-accent",
          )}
          style={{ width: `${progress}%` }}
          aria-hidden
        />
      )}
    </li>
  );
}
