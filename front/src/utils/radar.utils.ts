import type { TPoint } from "@/types/geometry.t";
import type { TRadarFrame } from "@/types/radar.t";

const FIRST_RING_OFFSET = 0.62;
const MIN_RING_COUNT = 4;

const COMPUTER_GAP = { min: 54, heightShare: 0.08, max: 70 };
const PHONE_GAP = {
  min: 34,
  heightShare: 0.061,
  widthShare: 0.19,
  sideMargin: 28,
  max: 46,
};

const clamp = (min: number, value: number, max: number): number =>
  Math.min(Math.max(min, value), max);

export const spaceRings = (
  width: number,
  height: number,
  isPhone: boolean,
): number => {
  if (!isPhone) {
    return clamp(
      COMPUTER_GAP.min,
      height * COMPUTER_GAP.heightShare,
      COMPUTER_GAP.max,
    );
  }
  return clamp(
    PHONE_GAP.min,
    Math.min(
      height * PHONE_GAP.heightShare,
      width * PHONE_GAP.widthShare - PHONE_GAP.sideMargin,
    ),
    PHONE_GAP.max,
  );
};

export const ringRadius = (
  { hubRadius, ringGap }: TRadarFrame,
  ring: number,
): number => hubRadius + ringGap * (FIRST_RING_OFFSET + ring);

export const radarReach = ({ width, height, center }: TRadarFrame): number =>
  Math.hypot(
    Math.max(center.x, width - center.x),
    Math.max(center.y, height - center.y),
  );

export const countRings = (frame: TRadarFrame): number =>
  Math.max(
    MIN_RING_COUNT,
    Math.ceil((radarReach(frame) - ringRadius(frame, 0)) / frame.ringGap) + 1,
  );

export const findRingAt = (
  frame: TRadarFrame,
  point: TPoint,
): number | null => {
  const distance = Math.hypot(
    point.x - frame.center.x,
    point.y - frame.center.y,
  );

  if (distance < frame.hubRadius) {
    return null;
  }
  return Math.round((distance - ringRadius(frame, 0)) / frame.ringGap);
};
