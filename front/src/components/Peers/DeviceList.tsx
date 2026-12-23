import { usePeersStore } from "@/stores/usePeersStore";
import { PeerActivity } from "@/types/peer.t";
import { describeDevice } from "@/utils/device.utils";
import { getPeerActivity, getPeerProgress } from "@/utils/peer.utils";
import DeviceRow from "./DeviceRow";

export default function DeviceList() {
  const peers = usePeersStore((state) => state.targetPeers);
  const ownDevice = describeDevice(
    navigator.userAgent,
    navigator.maxTouchPoints,
  );

  return (
    <ul className="divide-line divide-y">
      <DeviceRow
        name={`${ownDevice.name} (this device)`}
        device={ownDevice}
        activity={PeerActivity.IDLE}
        progress={0}
      />
      {peers.map((peer) => (
        <DeviceRow
          key={peer.peerId}
          name={peer.device?.name ?? "Device"}
          device={peer.device}
          activity={getPeerActivity(peer)}
          progress={getPeerProgress(peer)}
        />
      ))}
    </ul>
  );
}
