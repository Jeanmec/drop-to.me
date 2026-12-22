import type { TDevice } from "@/schemas/device.schema";
import { PeerActivity, type TPeer } from "@/types/peer.t";
import { describeSoftware } from "@/utils/device.utils";
import { COMPLETE_PERCENT } from "@/utils/percent.utils";

export const getPeerActivity = (peer: TPeer | undefined): PeerActivity => {
  if (!peer) {
    return PeerActivity.LEFT;
  }
  if (peer.isSending) {
    return PeerActivity.SENDING;
  }
  if (peer.sendProgress === COMPLETE_PERCENT) {
    return PeerActivity.SENT;
  }
  if (peer.isReceiving) {
    return PeerActivity.INCOMING;
  }
  if (peer.isChoosingFile) {
    return PeerActivity.CHOOSING;
  }
  return peer.isReachable ? PeerActivity.IDLE : PeerActivity.LINKING;
};

export const getPeerProgress = (peer: TPeer | undefined): number => {
  switch (getPeerActivity(peer)) {
    case PeerActivity.SENDING:
    case PeerActivity.SENT:
      return peer?.sendProgress ?? 0;
    case PeerActivity.INCOMING:
      return peer?.receiveProgress ?? 0;
    default:
      return 0;
  }
};

export const isPeerTransferring = (activity: PeerActivity): boolean =>
  activity === PeerActivity.SENDING || activity === PeerActivity.INCOMING;

export const describeActivity = (
  activity: PeerActivity,
  device: TDevice | undefined,
): string => {
  switch (activity) {
    case PeerActivity.LEFT:
      return "Left";
    case PeerActivity.LINKING:
      return "Connecting…";
    case PeerActivity.CHOOSING:
      return "Choosing a file…";
    case PeerActivity.SENDING:
      return "Sending";
    case PeerActivity.SENT:
      return "Sent";
    case PeerActivity.INCOMING:
      return "Sending to you";
    case PeerActivity.IDLE:
      return device ? describeSoftware(device) : "Connected";
  }
};

export const countDevices = (count: number): string =>
  count === 1 ? "1 device" : `${count} devices`;
