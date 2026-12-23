import clsx from "clsx";
import Icon from "@/components/Icons/Icon";
import { DeviceKind } from "@/types/device.t";
import type { TPeer } from "@/types/peer.t";
import { countDevices } from "@/utils/peer.utils";
import DeviceIcon from "./DeviceIcon";
import styles from "./Peers.module.css";

const KINDS = [DeviceKind.COMPUTER, DeviceKind.PHONE, DeviceKind.TABLET];

interface PeerCountProps {
  peers: TPeer[];
  onOpen: () => void;
}

export default function PeerCount({ peers, onOpen }: PeerCountProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={clsx(
        styles.count,
        "bg-raised hover:bg-raised-hover text-label flex min-h-11 cursor-pointer items-center gap-2.25 rounded-full pr-3 pl-3.5 font-semibold whitespace-nowrap",
      )}
    >
      {KINDS.filter((kind) =>
        peers.some(({ device }) => device?.kind === kind),
      ).map((kind) => (
        <DeviceIcon key={kind} kind={kind} className="text-accent size-4.5" />
      ))}
      {countDevices(peers.length)}
      <Icon.chevronDown className="text-muted size-4" />
    </button>
  );
}
