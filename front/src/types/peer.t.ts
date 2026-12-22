import type { TDevice } from "@/schemas/device.schema";
import type { TPeerChannel } from "@/types/peerChannel.t";

export enum PeerActivity {
  LEFT = "LEFT",
  LINKING = "LINKING",
  IDLE = "IDLE",
  CHOOSING = "CHOOSING",
  SENDING = "SENDING",
  SENT = "SENT",
  INCOMING = "INCOMING",
}

export type TPeer = {
  peerId: string;
  channel: TPeerChannel | null;
  isReachable: boolean;
  isChoosingFile: boolean;
  isSending: boolean;
  isReceiving: boolean;
  device?: TDevice;
  // whole percent acknowledged by this peer; 100 only once it confirmed the complete file
  sendProgress?: number;
  // whole percent received from this peer
  receiveProgress?: number;
};
