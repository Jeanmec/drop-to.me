import type { TPoint } from "@/types/geometry.t";

// degrees run clockwise from the top
export type TStepArc = {
  center: TPoint;
  radius: number;
  startDegrees: number;
  endDegrees: number;
  tailRadians: number;
  arrivalShares: number[];
};
