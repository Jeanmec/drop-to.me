import Icon from "@/components/Icons/Icon";
import { DeviceKind } from "@/types/device.t";

interface DeviceIconProps {
  kind: DeviceKind | undefined;
  className: string;
}

export default function DeviceIcon({ kind, className }: DeviceIconProps) {
  switch (kind) {
    case DeviceKind.COMPUTER:
      return <Icon.computer className={className} />;
    case DeviceKind.PHONE:
      return <Icon.phone className={className} />;
    case DeviceKind.TABLET:
      return <Icon.tablet className={className} />;
    case undefined:
      return <Icon.devices className={className} />;
  }
}
