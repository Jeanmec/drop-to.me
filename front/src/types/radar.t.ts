import type { TDevice } from "@/schemas/device.schema";
import type { TBox, TPoint } from "@/types/geometry.t";

export enum RadarMode {
  SILENT = "SILENT",
  SEARCHING = "SEARCHING",
  CALLING = "CALLING",
  RECEIVING = "RECEIVING",
  DROPPING = "DROPPING",
  DELIVERED = "DELIVERED",
}

export enum LabelSide {
  ABOVE = "ABOVE",
  BELOW = "BELOW",
}

// pixels from the top left corner of the field
export type TRadarFrame = {
  width: number;
  height: number;
  center: TPoint;
  hubRadius: number;
  ringGap: number;
  isPhone: boolean;
  obstacles: TBox[];
};

export type TSlot = {
  ring: number;
  center: TPoint;
  labelSide: LabelSide;
  box: TBox;
};

export type TSeat = {
  peerId: string;
  device?: TDevice;
};
