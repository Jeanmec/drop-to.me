import clsx from "clsx";
import QuietZone from "@/components/ui/QuietZone";
import type { TDevice } from "@/schemas/device.schema";
import { PeerActivity } from "@/types/peer.t";
import { describeActivity } from "@/utils/peer.utils";
import styles from "./Peers.module.css";

interface PeerLabelProps {
  device: TDevice | undefined;
  activity: PeerActivity;
  progress: number; // 0-100
  isPhone: boolean;
}

const describePeer = (
  activity: PeerActivity,
  device: TDevice | undefined,
  progress: number,
  isPhone: boolean,
): string => {
  switch (activity) {
    case PeerActivity.SENDING:
      return `Sending ${progress}%`;
    case PeerActivity.INCOMING:
      return `${isPhone ? "To you" : "Sending to you"} ${progress}%`;
    case PeerActivity.IDLE:
      return isPhone && device
        ? device.system
        : describeActivity(activity, device);
    default:
      return describeActivity(activity, device);
  }
};

const toneClass = (activity: PeerActivity): string => {
  switch (activity) {
    case PeerActivity.SENDING:
    case PeerActivity.INCOMING:
      return "text-accent";
    case PeerActivity.SENT:
      return "text-success";
    case PeerActivity.LEFT:
      return "text-alert";
    default:
      return "text-muted";
  }
};

export default function PeerLabel({
  device,
  activity,
  progress,
  isPhone,
}: PeerLabelProps) {
  const name = device?.name ?? "Device";

  return (
    <span
      className={clsx(
        "max-w-full text-center",
        activity === PeerActivity.LEFT && styles.leaving,
      )}
    >
      <QuietZone className="grid justify-items-center gap-0.5 leading-tight">
        <b
          className="max-md:text-caption max-w-full truncate text-sm font-semibold"
          title={name}
        >
          {name}
        </b>
        <span
          className={clsx(
            "max-md:text-micro min-h-4 max-w-full truncate text-xs tabular-nums",
            toneClass(activity),
          )}
        >
          {describePeer(activity, device, progress, isPhone)}
        </span>
      </QuietZone>
    </span>
  );
}
